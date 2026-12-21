import {describe,it,expect} from 'vitest';
import worker from '../src/index';
const env={REPORTING_ENABLED:'false',TURNSTILE_SITE_KEY:'',CORS_ORIGINS:'https://metrocitycentre.github.io'} as any;
describe('fail-closed API',()=>{
it('health advertises unavailable submissions',async()=>{const r=await worker.fetch(new Request('https://example.com/api/v1/health'),env,{} as any);expect(r.status).toBe(200);expect((await r.json() as any).reporting_available).toBe(false)});
it('never accepts reports without configured secrets',async()=>{const r=await worker.fetch(new Request('https://example.com/api/v1/reports',{method:'POST',body:'{}'}),env,{} as any);expect(r.status).toBe(503)});
it('rejects unknown applications',async()=>{const r=await worker.fetch(new Request('https://example.com/api/v1/config/not-an-app'),env,{} as any);expect(r.status).toBe(404)});
it('returns a public application config without secrets',async()=>{const r=await worker.fetch(new Request('https://example.com/api/v1/config/sc4-icon-studio'),env,{} as any);const body=await r.text();expect(body).toContain('SC4 Icon Studio');expect(body).not.toContain('GITHUB_TOKEN')});
});
