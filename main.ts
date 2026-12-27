import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const i=process.env.MAKEFUN_INPUT_DIR??'/input',o=process.env.MAKEFUN_OUTPUT_DIR??'/output',f=readdirSync(i)[0]
writeFileSync(o+'/'+f.slice(0,-3)+'.out',readFileSync(i+'/'+f,'utf8').split('\n').map(l=>l.replace(/(.)(.)/gus,'$2$1')).join('\n'))
