#ifdef GL_ES
precision mediump float;
precision mediump int;
#endif

uniform sampler2D u_tex0;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform vec3 u_color3;
uniform float u_threshold;
uniform float u_noiseScale;

varying vec2 vTexCoord;

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
    // CORRECCIÓN VERTICAL: invertir Y
    vec4 texColor = texture2D(u_tex0, vec2(vTexCoord.x, 1.0 - vTexCoord.y));
    float brightness = (texColor.r + texColor.g + texColor.b) / 3.0;

    float noise = random(vTexCoord * u_noiseScale);

    if (brightness + noise * 0.1 < u_threshold) {
        gl_FragColor = vec4(u_color1, 1.0);
    } else if (brightness + noise * 0.1 < u_threshold + 0.3) {
        gl_FragColor = vec4(u_color2, 1.0);
    } else {
        gl_FragColor = vec4(u_color3, 1.0);
    }
}
