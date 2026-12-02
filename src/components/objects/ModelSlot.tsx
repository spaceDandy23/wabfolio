import { Suspense, useEffect, useMemo, type ReactNode } from 'react'
import { useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js'
import { KTX2Loader } from 'three-stdlib'
import { assets } from '../../config/assets'

function Model({ src }: { src: string }) {
  const gl = useThree(state => state.gl)
  const ktx2 = useMemo(() => new KTX2Loader().setTranscoderPath(assets.decoders.basis).detectSupport(gl), [gl])
  useEffect(() => () => { ktx2.dispose() }, [ktx2])
  const { scene } = useGLTF(src, assets.decoders.draco, true, loader => loader.setKTX2Loader(ktx2))
  const clone = useMemo(() => cloneSkeleton(scene), [scene])
  return <primitive object={clone} />
}

export function ModelSlot({ name, children }: { name: string; children: ReactNode }) {
  const src = assets.models[name]
  return src ? <Suspense fallback={children}><Model src={src} /></Suspense> : children
}
