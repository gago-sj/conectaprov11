import React from "react";
import Link from "next/link";

export default function LayoutMain({ title, desc, children }) {
  return (
    <>
      <nav style={{background:"#111",padding:"1rem",borderBottom:"1px solid #2a2d31"}}>
        <div style={{maxWidth:"1280px",margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",color:"#fff"}}>
          <div style={{fontWeight:600,display:"flex",alignItems:"center",gap:".5rem"}}>
            <span role="img" aria-label="link">🔗</span>
            <span>ConectaPro</span>
            <span style={{backgroundColor:"rgba(16,185,129,.15)",color:"#10b981",border:"1px solid rgba(16,185,129,.4)",fontSize:".625rem",padding:".25rem .5rem",borderRadius:".5rem"}}>beta</span>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:"1rem",fontSize:".8rem"}}>
            <Link href="/">Início</Link>
            <Link href="/Profissionais">Profissionais</Link>
            <Link href="/SolicitarOrcamento">Orçamento</Link>
            <Link href="/BuscarProjetos">Projetos</Link>
            <Link href="/Dashboard">Dashboard</Link>
            <Link href="/Loja">Loja</Link>
            <Link href="/Suporte">Suporte</Link>
          </div>
        </div>
      </nav>

      <main style={{padding:"2rem 1rem",maxWidth:"1280px",margin:"0 auto"}}>
        {title && <h1 style={{fontSize:"1.5rem",fontWeight:600}}>{title}</h1>}
        {desc && <p style={{color:"#9ca3af"}}>{desc}</p>}
        {children}
      </main>

      <footer style={{borderTop:"1px solid #2a2d31",background:"#0f0f10",padding:"2rem 1rem 4rem",color:"#6b7280",fontSize:".75rem",textAlign:"center"}}>
        <div style={{maxWidth:"1280px",margin:"0 auto"}}>
          <div style={{marginBottom:".5rem"}}>ConectaPro © Todos os direitos reservados.</div>
          <div style={{color:"#9ca3af",maxWidth:"700px",margin:"0 auto"}}>
            Plataforma voltada a conectar clientes e profissionais verificados.
            Transparência, segurança e praticidade no fechamento de serviços.
          </div>
        </div>
      </footer>
    </>
  );
}
