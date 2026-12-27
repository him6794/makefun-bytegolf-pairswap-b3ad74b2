import{readFileSync as r,writeFileSync as w,readdirSync as d}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=d(I)[0]
w(O+'/'+F.slice(0,-2)+'out',r(I+'/'+F,'utf8').split('\n').map(x=>x.replace(/(.)(.)/gus,'$2$1')).join('\n'))
