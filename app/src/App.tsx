import { Catalog } from "@/components/Catalog"
import { Lesson } from "@/components/Lesson"
import { Roleplay } from "@/components/Roleplay"
import { RoleplaySession } from "@/components/RoleplaySession"
import { Shell } from "@/components/Shell"
import { useRoute } from "@/lib/router"

function App() {
  const [route] = useRoute()

  return (
    <Shell wide={route.name === "catalog"}>
      {route.name === "lesson" ? (
        <Lesson id={route.id} />
      ) : route.name === "roleplay" ? (
        <Roleplay />
      ) : route.name === "roleplay-session" ? (
        <RoleplaySession id={route.id} />
      ) : (
        <Catalog />
      )}
    </Shell>
  )
}

export default App
