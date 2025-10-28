import React from "react";
export default function Categorias() {
  const lista=[
    {titulo:"Construção e Reforma",itens:["Pedreiro","Pintura","Drywall","Piso e Revestimento","Reformas Gerais"]},
    {titulo:"Elétrica e Hidráulica",itens:["Eletricista","Instalação de chuveiro","Quadro de disjuntores","Encanador","Desentupimento"]},
    {titulo:"Climatização e Energia",itens:["Instalação de Ar","Manutenção de Ar","Placas Solares"]},
    {titulo:"Consultoria e Tecnologia",itens:["Automação","Marketing","Redes Sociais","Criação de site","Treinamentos"]}
  ];
  return (
    <section>
      <h2>Categorias em destaque</h2>
      <p>Escolha o tipo de serviço que você precisa e receba orçamentos rápidos de profissionais verificados.</p>
      <div style={{display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))"}}>
        {lista.map((g,i)=>(
          <div key={i} style={{background:"#1a1c1f",padding:"1rem",borderRadius:"1rem"}}>
            <h3 style={{color:"#9ca3af"}}>{g.titulo}</h3>
            <ul>{g.itens.map((x,j)=>(<li key={j}>{x}</li>))}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
