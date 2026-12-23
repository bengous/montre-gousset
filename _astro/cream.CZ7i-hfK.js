import{a as e,i as t,n,r,t as i}from"./stage.DVtv9QoL.js";var a=11.9,o=.001,s=48,c=240,l=`
uniform float hardening; // from 0, cream, to 1, guilloche
varying vec2 vAt;        // on the dial, before the cream swells out of its circle

const float RADIUS = ${a.toFixed(1)};

/** From 0 to 1, how far the cream is between two moments of its hardening. */
float since(float start, float end) {
  return smoothstep(start, end, hardening);
}

/** Round ridges with a sharp crease between them, as a star nozzle leaves them. */
float piped(float phase) {
  return pow(abs(cos(0.5 * phase)) + 1e-4, 0.62);
}

float cut(float phase) {
  return 0.5 + 0.5 * cos(phase);
}

/** Twelve ridges, then three times as many. From 0 in a crease to 1 on a ridge. */
float ridgeAt(vec2 at) {
  float turned = atan(at.y, at.x) + mix(0.17, 0.0, since(0.05, 0.72)) * length(at);
  return mix(piped(12.0 * turned), cut(36.0 * turned), since(0.12, 0.5));
}

/** They divide once more, into waves too fine for the points of the disc. */
float grooveAt(vec2 at) {
  float divided = since(0.42, 0.82);
  float turned = atan(at.y, at.x) + mix(0.17, 0.0, since(0.05, 0.72)) * length(at);
  return mix(ridgeAt(at), cut(108.0 * turned + 1.5 * divided * sin(2.6 * length(at))), divided);
}

/** Height above the plane of the dial, in millimetres. */
float heightAt(vec2 at, float ridge) {
  float share = min(1.0, length(at) / RADIUS);
  float dome = pow(1.0 - pow(share, 2.6) + 1e-5, 0.55);
  float swell = min(1.0, 5.0 * share) * sqrt(1.0 - pow(share, 7.0) + 1e-5);
  float tip = 0.9 * exp(-49.0 * share * share) * (1.0 - since(0.12, 0.5));
  float height = mix(3.4, 0.02, since(0.0, 0.8)) * dome + mix(1.5, 0.05, since(0.05, 0.84)) * ridge * swell + tip;
  return 0.4 + height - 0.5 * smoothstep(0.93, 1.0, share);
}
`,u=`
vAt = position.xy;
float ridge = mix(ridgeAt(vAt), 0.5, since(0.42, 0.82));
// the ridges swell out of the circle, and leave a scalloped edge
vec3 transformed = vec3(vAt * mix(0.93 + 0.07 * ridge, 1.0, since(0.1, 0.6)), heightAt(vAt, ridge));
`,d=`
float cleared(vec2 at) {
  float seconds = 1.0 - smoothstep(4.4, 5.4, length(at + vec2(0.0, 9.0)));
  float middle = 1.0 - smoothstep(1.2, 3.4, length(at));
  float name = 1.0 - smoothstep(0.8, 1.15, length((at - vec2(0.0, 6.15)) / vec2(6.3, 2.35)));
  return max(max(seconds, max(middle, name)) * since(0.55, 0.84), since(0.8, 1.0));
}
`,f=`
float hard = since(0.3, 0.82);
float ridge = grooveAt(vAt);
vec3 crease = mix(vec3(0.62, 0.4, 0.17), vec3(0.62, 0.61, 0.59), hard);
vec3 peak = mix(vec3(0.98, 0.9, 0.72), vec3(0.86, 0.85, 0.82), hard);
diffuseColor.rgb = mix(crease, peak, pow(ridge + 1e-4, mix(1.3, 0.8, hard)) * mix(1.0, 0.9, length(vAt) / RADIUS));
diffuseColor.a = 1.0 - cleared(vAt);
`,p=`
// no finer than a pixel, or the ridges would flicker
float near = max(0.02, 0.6 * length(fwidth(vAt)));
vec2 east = vAt + vec2(near, 0.0);
vec2 north = vAt + vec2(0.0, near);
float here = heightAt(vAt, ridge);
vec2 slope = vec2(heightAt(east, grooveAt(east)), heightAt(north, grooveAt(north))) - here;
vec3 normal = normalize(normalMatrix * vec3(-slope, near));
vec3 nonPerturbedNormal = normal;
`;function m(){let e=new Float32Array(35280),t=[];for(let n=0;n<=s;n++)for(let i=0;i<c;i++){let l=r.lerp(o,a,n/s),u=i/c*2*Math.PI,d=n*c+i;e.set([l*Math.cos(u),l*Math.sin(u)],d*3);let f=n*c+(i+1)%c;n<s&&t.push(d,d+c,f,f,d+c,f+c)}return new n().setAttribute(`position`,new i(e,3)).setIndex(t)}var h=class{#e={value:0};mesh=new t(m(),new e({roughness:.4,transparent:!0}));constructor(){this.mesh.material.onBeforeCompile=e=>{e.uniforms.hardening=this.#e,e.vertexShader=`${l}${e.vertexShader.replace(`#include <begin_vertex>`,u)}`,e.fragmentShader=`uniform mat3 normalMatrix;
${l}${d}${e.fragmentShader.replace(`#include <color_fragment>`,f).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = 0.55 * hard;`).replace(`#include <normal_fragment_begin>`,p)}`}}set hardening(e){this.#e.value=e,this.mesh.visible=e<1}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};export{h as Cream};