import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const i=process.env.MAKEFUN_INPUT_DIR??'/input',o=process.env.MAKEFUN_OUTPUT_DIR??'/output',f=readdirSync(i)[0]
const p=o+'/'+f.replace(/\.in$/,'')+'.out'
writeFileSync(p,readFileSync(i+'/'+f,'utf8').split('\n').map(l=>l.replace(/(.)(.)/gus,'$2$1')).join('\n'))
