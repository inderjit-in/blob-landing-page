varying vec2 vUv;
varying float vCustomNoise;
uniform float uColorChange;

void main() {

    vec4 c1 = vec4(0.79, 0.32, 0.95, 1.0);
    vec4 c2 = vec4(0.93, 0.84, 0.98, 1.0);

    vec4 c3 = vec4(0.23, 0.64, 2.0, 1.0);
    vec4 c4 = vec4(0.93, 0.84, 0.98, 1.0);

    float ss = smoothstep(-0.17, 0.17, vCustomNoise);

    vec4 Color1 = mix(c1,c2,ss);
    vec4 Color2 = mix(c3,c4,ss);

    vec4 FinalColor = mix(Color1, Color2, uColorChange);
    
	gl_FragColor = FinalColor;
}