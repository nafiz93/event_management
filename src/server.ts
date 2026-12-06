import { app, port } from "./app";
import { initDb } from "./config/db";

const main=()=>{

app.listen(port,()=>{
    console.log(`app is listening on this ${port}`)
})

initDb()
}

main()