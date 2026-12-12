export function Lighting() {
  return (
    <>
      {/* Warm golden-hour kitchen base fill */}
      <ambientLight intensity={0.62} color="#F8E7D2" />
      <hemisphereLight args={['#FFDDB3', '#2F241D', 0.45]} />

      {/* Primary window sunlight from upper-left */}
      <directionalLight
        position={[-6, 4.5, 4]}
        intensity={1.55}
        color="#FFCF94"
      />

      {/* Subtle warm rim from behind-right to outline pan and herbs */}
      <directionalLight
        position={[5.5, 2.8, -2]}
        intensity={0.45}
        color="#F28C45"
      />

      {/* Soft cool-charcoal bounce from the shadowed back wall */}
      <pointLight
        position={[2.5, 0.5, 3.5]}
        intensity={0.35}
        distance={14}
        color="#D7C8B8"
      />
    </>
  )
}
