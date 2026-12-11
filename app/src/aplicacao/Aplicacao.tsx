import { Catalogo } from "@/funcionalidades/catalogo/Catalogo"
import { Aula } from "@/funcionalidades/aulas/Aula"
import { SelecaoRolePlay } from "@/funcionalidades/role-play/SelecaoRolePlay"
import { SessaoRolePlay } from "@/funcionalidades/role-play/SessaoRolePlay"
import { Shell } from "@/aplicacao/Shell"
import { useRoute } from "@/compartilhado/roteador"

function Aplicacao() {
  const [route] = useRoute()

  return (
    <Shell wide={route.name === "catalog"}>
      {route.name === "lesson" ? (
        <Aula id={route.id} />
      ) : route.name === "roleplay" ? (
        <SelecaoRolePlay />
      ) : route.name === "roleplay-session" ? (
        <SessaoRolePlay id={route.id} />
      ) : (
        <Catalogo />
      )}
    </Shell>
  )
}

export default Aplicacao
