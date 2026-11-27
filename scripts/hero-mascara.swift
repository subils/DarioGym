// Máscara de sujeto (Vision) para hero-fondo.py: swiftc -O -o /tmp/m scripts/hero-mascara.swift && /tmp/m foto.png alpha.png
import Vision
import CoreImage
import AppKit
// Máscara de sujeto (Vision) de la foto: escribe un PNG en gris del mismo tamaño
let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1])
let ci = CIImage(contentsOf: url)!
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
let obs = req.results!.first!
let buf = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
let mask = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
let cg = ctx.createCGImage(mask, from: mask.extent)!
let rep = NSBitmapImageRep(cgImage: cg)
try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]))
print(mask.extent)
