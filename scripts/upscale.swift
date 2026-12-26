// Enlarges a photo 4x on this Mac with the super-resolution built into macOS 26+.
// Input up to 1920x1920. Build: swiftc -O -swift-version 5 scripts/upscale.swift -o /tmp/upscale
// Usage: /tmp/upscale output/photos-2026/originals/NAME.png output/photos-2026/masters-4k/NAME.png
// A master is only valid for the original it came from: redo it when the original changes.
import VideoToolbox; import CoreImage; import AppKit
let a=CommandLine.arguments
print("supported",VTSuperResolutionScalerConfiguration.isSupported,VTSuperResolutionScalerConfiguration.supportedScaleFactors)
let ci=CIImage(contentsOf:URL(fileURLWithPath:a[1]))!
let w=Int(ci.extent.width),h=Int(ci.extent.height),f=VTSuperResolutionScalerConfiguration.supportedScaleFactors.max()!
guard let cfg=VTSuperResolutionScalerConfiguration(frameWidth:w,frameHeight:h,scaleFactor:f,inputType:.image,usePrecomputedFlow:false,qualityPrioritization:.normal,revision:VTSuperResolutionScalerConfiguration.defaultRevision) else {print("nil config",w,h,f);exit(2)}
print("model status",cfg.configurationModelStatus.rawValue,"formats",cfg.sourcePixelBufferAttributes)
if cfg.configurationModelStatus != .ready {
  let g=DispatchSemaphore(value:0); var failed=false
  cfg.downloadConfigurationModel{e in if let e {print("download error",e);failed=true}; g.signal()}
  while g.wait(timeout:.now()+20) == .timedOut {print("downloading",cfg.configurationModelPercentageAvailable)}
  print("model status",cfg.configurationModelStatus.rawValue); if failed {exit(4)}
}
if a.count<3 {exit(0)}
func buf(_ at:[String:Any],_ w:Int,_ h:Int)->CVPixelBuffer{var p:CVPixelBuffer?;let fmt=(at[kCVPixelBufferPixelFormatTypeKey as String] as? [NSNumber])?.first?.uint32Value ?? (at[kCVPixelBufferPixelFormatTypeKey as String] as? NSNumber)?.uint32Value ?? kCVPixelFormatType_64RGBAHalf;var d=at;d.removeValue(forKey:kCVPixelBufferPixelFormatTypeKey as String);d[kCVPixelBufferIOSurfacePropertiesKey as String]=[String:Any]();let r=CVPixelBufferCreate(nil,w,h,fmt,d as CFDictionary,&p);if r != 0 {print("buf",r,at);exit(3)};return p!}
let s=buf(cfg.sourcePixelBufferAttributes as [String:Any],w,h),d=buf(cfg.destinationPixelBufferAttributes as [String:Any],w*f,h*f)
let cs=CGColorSpace(name:CGColorSpace.sRGB)!; let ctx=CIContext(options:[.workingColorSpace:cs])
for b in [s,d]{CVBufferSetAttachment(b,kCVImageBufferCGColorSpaceKey,cs,.shouldPropagate)}
ctx.render(ci,to:s,bounds:ci.extent,colorSpace:cs)
let p=VTFrameProcessor(); try p.startSession(configuration:cfg)
let par=VTSuperResolutionScalerParameters(sourceFrame:VTFrameProcessorFrame(buffer:s,presentationTimeStamp:.zero)!,previousFrame:nil,previousOutputFrame:nil,opticalFlow:nil,submissionMode:.random,destinationFrame:VTFrameProcessorFrame(buffer:d,presentationTimeStamp:.zero)!)!
let sem=DispatchSemaphore(value:0)
Task.detached{do{_=try await p.process(parameters:par)}catch{print("ERR",error)};sem.signal()}
sem.wait(); p.endSession()
let o=CIImage(cvPixelBuffer:d,options:[.colorSpace:cs]); try ctx.writePNGRepresentation(of:o,to:URL(fileURLWithPath:a[2]),format:.RGBA8,colorSpace:cs); print("done",w*f,h*f)
