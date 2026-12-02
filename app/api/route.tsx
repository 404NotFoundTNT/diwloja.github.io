export async function  GET () {

  // Pedido (fetch) de dados à API externa
const url = "https://jokes.pw.deisi.ulusofona.pt/api/jokes/";
const res = await fetch(url)
const data = await res.json()

// Envio de dados JSON para o frontend
return Response.json(data, { status: 200 })
}

