/**
 * El correo del ministerio. Es largo y sin espacios: puede partirse entre sus palabras o antes de la arroba
 * (o donde haga falta en pantallas muy estrechas) para no salirse de su columna ni montarse sobre la de al lado.
 */
export function Correo() {
  return (
    <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
      ministerio
      <wbr />
      lagloria
      <wbr />
      esdelsenor7
      <wbr />
      @gmail.com
    </span>
  )
}
