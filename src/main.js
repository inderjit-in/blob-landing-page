import * as THREE from 'three';
import GUI from 'lil-gui'; 
import vertex from '../src/shaders/vertex.glsl'
import fragment from '../src/shaders/fragment.glsl'
import { Wireframe } from 'three/examples/jsm/Addons.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger); 


const canvas = document.querySelector('.canvas')
const data = {
  fov:75,
  aspc: window.innerWidth / window.innerHeight,
  min: 1,
  max:100
}

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(data.fov, data.aspc, data.min, data.max)
camera.position.z = 5



const geometry = new THREE.IcosahedronGeometry(2.7,32);
const material = new THREE.ShaderMaterial({
  vertexShader: vertex,
  fragmentShader: fragment,
  uniforms:{
    uTime:{value:0.0},
    uColorToggle:{value:0},
    uColorChange:{value:0}
  },
  wireframe:false
})


const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

mesh.position.y= -3.5;


const tl1 = gsap.timeline({
  scrollTrigger:{
    trigger:'.contPage',
    start:'top top',
    end:'bottom 90%',
    scrub:2,
    // markers:true
  }
})
tl1.to(mesh.position,{
  y:0,
  z:'-2',
  ease:'linear'
},'a')
tl1.to(material.uniforms.uColorChange,{
  value:1,
  ease:'linear'
},'a')
tl1.to('.mainText',{
  opacity:0
}, 'a')
tl1.to('.secondText',{
  opacity:1
})


const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha:true});
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))

const resizeUpdate = () =>{
  camera.aspect = window.innerWidth/window.innerHeight
  camera.updateProjectionMatrix()

  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
}

window.addEventListener('resize',resizeUpdate)


const clock = new THREE.Clock()
const animation = () => {
  requestAnimationFrame(animation)
  material.uniforms.uTime.value = clock.getElapsedTime();
  renderer.render(scene,camera)
}

animation()