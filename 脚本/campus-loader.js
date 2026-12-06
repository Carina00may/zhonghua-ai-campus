import { GLTFLoader as ThreeGLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

export class GLTFLoader extends ThreeGLTFLoader {
  constructor(manager) {
    super(manager)
    this.setMeshoptDecoder(MeshoptDecoder)
  }
}
