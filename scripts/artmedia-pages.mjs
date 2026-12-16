import {execFileSync} from 'node:child_process'
const sha=process.env.CF_PAGES_COMMIT_SHA||execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
if(!/^[0-9a-f]{40}$/.test(sha))throw Error('Missing commit for public source archive')
const repository='https://github.com/ArtMadiaMaker/ArtMediaCAD'
Object.assign(process.env,{
 NEXT_PUBLIC_SOURCE_CODE_URL:repository,
 NEXT_PUBLIC_CAD_ARCHIVE:repository+'/archive/'+sha+'.zip',
 NEXT_PUBLIC_SUPPORT_HINT:'off',NEXT_TELEMETRY_DISABLED:'1',LAYERLING_BUILD_CPUS:'2',
 NODE_OPTIONS:'--max-old-space-size=6144'
})
for(const script of ['cad-notices','build-static-export'])execFileSync(process.execPath,['scripts/'+script+'.mjs'],{stdio:'inherit'})
