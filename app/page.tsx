"use client";
import React, { useEffect, useState, useRef } from "react";


// ── Hook de breakpoint ─────────────────────────────────────
function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return mobile;
}

// Breakpoint exclusivo para o modal de cadastro
function useIsSmallScreen() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const check = () => setSmall(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return small;
}

// ── Temas ──────────────────────────────────────────────────
const temas = {
  dark: {
    bg: "#06111f", surface: "#0f172a", surfaceAlt: "rgba(255,255,255,0.04)",
    border: "rgba(255,255,255,0.06)", borderInput: "rgba(255,255,255,0.08)",
    text: "#ffffff", textMuted: "#94a3b8",
    inputBg: "rgba(255,255,255,0.03)", topoBg: "linear-gradient(135deg,#071b2e,#0f172a)",
    cardBg: "#0f172a", modalBg: "#0f172a", overlay: "rgba(0,0,0,0.75)",
    bannerBg: "rgba(239,68,68,0.08)", bannerBorder: "rgba(239,68,68,0.25)",
    cardShadow: "none",
    headerText: "#ffffff", headerBtnBg: "rgba(255,255,255,0.08)", headerBtnBorder: "rgba(255,255,255,0.2)",
    btnVerdeBorder: "rgba(34,197,94,0.35)",   btnVerdeBg: "rgba(34,197,94,0.08)",
    btnVermBorder:  "rgba(239,68,68,0.35)",   btnVermBg:  "rgba(239,68,68,0.08)",
    btnLarBorder:   "rgba(251,146,60,0.45)",  btnLarBg:   "rgba(251,146,60,0.10)",
    btnAzulBorder:  "rgba(96,165,250,0.35)",  btnAzulBg:  "rgba(96,165,250,0.08)",
    btnNeutroBorder:"rgba(255,255,255,0.08)", btnNeutroBg:"rgba(255,255,255,0.03)",
  },
  light: {
    bg: "#eef2f7", surface: "#ffffff", surfaceAlt: "rgba(30,64,175,0.04)",
    border: "rgba(30,64,175,0.12)", borderInput: "rgba(30,64,175,0.18)",
    text: "#0f172a", textMuted: "#2d4a7a",
    inputBg: "#f8faff", topoBg: "linear-gradient(135deg,#4a6080,#5a7295)",
    cardBg: "#ffffff", modalBg: "#ffffff", overlay: "rgba(15,23,42,0.6)",
    bannerBg: "rgba(239,68,68,0.08)", bannerBorder: "rgba(239,68,68,0.25)",
    cardShadow: "0 2px 8px rgba(30,64,175,0.10), 0 4px 16px rgba(30,64,175,0.06)",
    headerText: "#ffffff", headerBtnBg: "rgba(255,255,255,0.15)", headerBtnBorder: "rgba(255,255,255,0.3)",
    btnVerdeBorder: "#16a34a",  btnVerdeBg: "rgba(22,163,74,0.08)",
    btnVermBorder:  "#dc2626",  btnVermBg:  "rgba(220,38,38,0.08)",
    btnLarBorder:   "#ea580c",  btnLarBg:   "rgba(234,88,12,0.08)",
    btnAzulBorder:  "#2563eb",  btnAzulBg:  "rgba(37,99,235,0.08)",
    btnNeutroBorder:"#3b5fa0",  btnNeutroBg:"rgba(30,64,175,0.04)",
  },
};

// botaoXStyle é gerado com base no tema para funcionar em light e dark
const getBotaoXStyle = (t: { borderInput: string; inputBg: string; textMuted: string }) => ({
  position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
  width: 34, height: 34, borderRadius: "50%",
  border: `1px solid ${t.borderInput}`,
  background: t.inputBg === "#ffffff" ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.07)",
  color: t.textMuted, cursor: "pointer", fontSize: 14,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
});

// ── Componentes de resumo ──────────────────────────────────
function ItemResumo({ emoji, titulo, valor, cor, sub, t, isMobile }) {
  return (
    <div style={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, padding: "9px 14px", borderRadius: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: cor, fontSize: isMobile ? 13 : 18 }}>{emoji} {titulo}</span>
        <strong style={{ color: t.text, fontSize: isMobile ? 13 : 18 }}>{valor}</strong>
      </div>
      {sub && <p style={{ margin: "3px 0 0 0", fontSize: isMobile ? 11 : 13, color: t.textMuted }}>{sub}</p>}
    </div>
  );
}

function BlocoTitulo({ label, cor }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0 2px 0" }}>
      <div style={{ flex: 1, height: 1, background: `${cor}30` }} />
      <span style={{ fontSize: 10, color: cor, fontWeight: 700, letterSpacing: 1 }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: `${cor}30` }} />
    </div>
  );
}

// ── Campos ─────────────────────────────────────────────────
function CampoTexto({ titulo, valor, onChange, t, isMobile }) {
  const botaoXStyle = getBotaoXStyle(t);
  const fs = isMobile ? 15 : 20;
  const lfs = isMobile ? 13 : 18;
  return (
    <div>
      <label style={{ display: "block", fontSize: lfs, color: t.textMuted, fontWeight: 500, marginBottom: 6 }}>{titulo}</label>
      <div style={{ position: "relative" }}>
        <input value={valor} onChange={(e) => onChange(e.target.value)}
          style={{ width: "100%", padding: "13px 16px", borderRadius: 14, border: `1px solid ${t.borderInput}`, background: t.inputBg, color: t.text, fontSize: fs, outline: "none", boxSizing: "border-box", paddingRight: 48 }} />
        {valor && <button onMouseDown={(e) => { e.preventDefault(); onChange(""); }} style={botaoXStyle}>✕</button>}
      </div>
    </div>
  );
}

function CampoNumero({ titulo, valor, onChange, validar, t, isMobile }) {
  const botaoXStyle = getBotaoXStyle(t);
  const fs = isMobile ? 15 : 20;
  const lfs = isMobile ? 13 : 18;
  const [texto, setTexto] = useState(String(valor ?? ""));
  const [anterior, setAnterior] = useState(String(valor ?? ""));
  const inputRef = useRef(null);

  useEffect(() => {
    if (document.activeElement !== inputRef.current) setTexto(String(valor ?? ""));
  }, [valor]);

  const aoFocar = () => setAnterior(String(valor ?? ""));
  const aoDigitar = (e) => { const raw = e.target.value.replace(/[^0-9]/g, ""); setTexto(raw); if (raw !== "") onChange(Number(raw)); };
  const aoSair = () => {
    if (texto === "") { const ant = Number(anterior); setTexto(String(ant)); onChange(ant); }
    else { const num = Number(texto); const c = validar ? validar(num) : num; setTexto(String(c)); onChange(c); }
  };
  const limpar = () => { setTexto(""); setTimeout(() => { inputRef.current?.focus(); inputRef.current?.select(); }, 0); };

  return (
    <div>
      <label style={{ display: "block", fontSize: lfs, color: t.textMuted, fontWeight: 500, marginBottom: 6 }}>{titulo}</label>
      <div style={{ position: "relative" }}>
        <input ref={inputRef} inputMode="numeric" value={texto} onFocus={aoFocar} onChange={aoDigitar} onBlur={aoSair}
          style={{ width: "100%", padding: "13px 16px", borderRadius: 14, border: `1px solid ${t.borderInput}`, background: t.inputBg, color: t.text, fontSize: fs, outline: "none", boxSizing: "border-box", paddingRight: 48 }} />
        {texto !== "" && texto !== "0" && <button onMouseDown={(e) => { e.preventDefault(); limpar(); }} style={botaoXStyle}>✕</button>}
      </div>
    </div>
  );
}

function CampoMoeda({ titulo, valor, onChange, validar, t, isMobile }) {
  const botaoXStyle = getBotaoXStyle(t);
  const fs = isMobile ? 15 : 20;
  const lfs = isMobile ? 13 : 18;
  const [editando, setEditando] = useState(false);
  const [textoLocal, setTextoLocal] = useState("");
  const [anterior, setAnterior] = useState(0);
  const inputRef = useRef(null);
  const fmt = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const aoFocar = () => { setAnterior(valor); const c = Math.round(Number(valor || 0) * 100); setTextoLocal(c > 0 ? String(c) : ""); setEditando(true); };
  const aoDigitar = (e) => { const raw = e.target.value.replace(/\D/g, ""); setTextoLocal(raw); onChange(Number(raw) / 100); };
  const aoSair = () => {
    setEditando(false);
    if (textoLocal === "") onChange(anterior);
    else { const num = Number(textoLocal) / 100; onChange(validar ? validar(num) : num); }
    setTextoLocal("");
  };
  const limpar = () => { setTextoLocal(""); setEditando(true); setTimeout(() => inputRef.current?.focus(), 0); };

  return (
    <div>
      <label style={{ display: "block", fontSize: lfs, color: t.textMuted, fontWeight: 500, marginBottom: 6 }}>{titulo}</label>
      <div style={{ position: "relative" }}>
        <input ref={inputRef} inputMode="numeric"
          value={editando ? (textoLocal ? fmt(Number(textoLocal) / 100) : "") : fmt(valor)}
          onFocus={aoFocar} onChange={aoDigitar} onBlur={aoSair}
          style={{ width: "100%", padding: "13px 16px", borderRadius: 14, border: `1px solid ${t.borderInput}`, background: t.inputBg, color: t.text, fontSize: fs, outline: "none", boxSizing: "border-box", paddingRight: 48 }} />
        {Number(valor) > 0 && <button onMouseDown={(e) => { e.preventDefault(); limpar(); }} style={botaoXStyle}>✕</button>}
      </div>
    </div>
  );
}

function CampoData({ titulo, dia, mes, ano, onChangeDia, onChangeMes, onChangeAno, t, isMobile }) {
  const lfs = isMobile ? 13 : 18;
  const sfs = isMobile ? 14 : 18;
  const dias = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
  const meses = [
    { v: "01", l: "Janeiro" }, { v: "02", l: "Fevereiro" }, { v: "03", l: "Março" },
    { v: "04", l: "Abril" }, { v: "05", l: "Maio" }, { v: "06", l: "Junho" },
    { v: "07", l: "Julho" }, { v: "08", l: "Agosto" }, { v: "09", l: "Setembro" },
    { v: "10", l: "Outubro" }, { v: "11", l: "Novembro" }, { v: "12", l: "Dezembro" },
  ];
  const anoAtual = new Date().getFullYear();
  const anos = Array.from({ length: 15 }, (_, i) => String(anoAtual + i));
  const sel = { flex: 1, padding: "14px 10px", borderRadius: 14, border: `1px solid ${t.borderInput}`, background: t.inputBg, color: t.text, fontSize: sfs, outline: "none", cursor: "pointer" };
  return (
    <div>
      <label style={{ display: "block", fontSize: lfs, color: t.textMuted, fontWeight: 500, marginBottom: 6 }}>{titulo}</label>
      <div style={{ display: "flex", gap: 8 }}>
        <select value={dia} onChange={(e) => onChangeDia(e.target.value)} style={sel}>
          <option value="">Dia</option>
          {dias.map((d) => <option key={d} value={d} style={{ background: t.modalBg }}>{d}</option>)}
        </select>
        <select value={mes} onChange={(e) => onChangeMes(e.target.value)} style={{ ...sel, flex: 2 }}>
          <option value="">Mês</option>
          {meses.map((m) => <option key={m.v} value={m.v} style={{ background: t.modalBg }}>{m.l}</option>)}
        </select>
        <select value={ano} onChange={(e) => onChangeAno(e.target.value)} style={sel}>
          <option value="">Ano</option>
          {anos.map((a) => <option key={a} value={a} style={{ background: t.modalBg }}>{a}</option>)}
        </select>
      </div>
    </div>
  );
}

// ── Painel de Resumo (reutilizado no desktop e no overlay mobile) ──
function PainelResumo({ sim, moeda, t, isMobile }) {
  const parcelasMax  = sim.parcelasMax || sim.parcelas;
  const parcelas_pre = sim.parcelas_pre ?? parcelasMax;
  const parcelas_pos = sim.parcelas_pos ?? 0;
  const reforcos_pre = sim.reforcos_pre ?? sim.quantidadeReforcos;
  const reforcos_pos = sim.reforcos_pos ?? 0;
  const meta         = sim.valorImovel * (sim.percentualEntrega / 100);
  const total_pre    = sim.entradaValor + sim.reforcoChaves + sim.valorParcela * parcelas_pre + sim.valorReforco * reforcos_pre;
  const total_pos    = sim.valorParcela * parcelas_pos + sim.valorReforco * reforcos_pos;
  const totalGeral   = total_pre + total_pos;
  const pctMeta      = meta > 0 ? (total_pre / meta) * 100 : 0;
  const difMeta      = total_pre - meta;
  const corPre = pctMeta >= 100 ? "#4ade80" : pctMeta >= 90 ? "#fbbf24" : "#f87171";
  const bgPre  = pctMeta >= 100 ? "rgba(74,222,128,0.08)" : pctMeta >= 90 ? "rgba(251,191,36,0.08)" : "rgba(248,113,113,0.08)";
  const bdPre  = pctMeta >= 100 ? "rgba(74,222,128,0.45)" : pctMeta >= 90 ? "rgba(251,191,36,0.45)" : "rgba(248,113,113,0.45)";
  const totalGeralOk = Math.abs(totalGeral - sim.valorImovel) < 1;
  const corGeral = totalGeralOk ? "#4ade80" : "#f87171";
  const valorParcelaEntrada = sim.parcelasEntrada > 1 ? sim.entradaValor / sim.parcelasEntrada : sim.entradaValor;
  const entradaLabel = sim.parcelasEntrada > 1 ? `${sim.parcelasEntrada}x de ${moeda(valorParcelaEntrada)}` : "À vista";
  const entregaFormatada = sim.entregaDia && sim.entregaMes && sim.entregaAno ? `${sim.entregaDia}/${sim.entregaMes}/${sim.entregaAno}` : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <h2 style={{ margin: "0 0 4px 0", fontSize: isMobile ? 16 : 22, fontWeight: 700, color: t.text }}>📊 Resumo Financeiro</h2>

      {/* Valor imóvel */}
      <div style={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, padding: "9px 14px", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: t.textMuted, fontSize: isMobile ? 13 : 18 }}>🏠 Valor do imóvel</span>
        <strong style={{ color: t.text, fontSize: isMobile ? 13 : 18 }}>{moeda(sim.valorImovel)}</strong>
      </div>

      {/* PRÉ */}
      <BlocoTitulo label={`PRÉ-ENTREGA — meta ${sim.percentualEntrega}%`} cor="#f59e0b" />
      <ItemResumo emoji="🔑" titulo={`Entrada (${entradaLabel})`} valor={moeda(sim.entradaValor)} cor="#f59e0b" t={t} isMobile={isMobile}
        sub={sim.parcelasEntrada > 1 ? `Meses 1–${sim.parcelasEntrada}: simultâneo com parcela mensal` : null} />
      <ItemResumo emoji="📅" titulo={`Parcelas pré — ${parcelas_pre}x de ${moeda(sim.valorParcela)}`} valor={moeda(sim.valorParcela * parcelas_pre)} cor="#f59e0b" t={t} isMobile={isMobile} />
      <ItemResumo emoji="🏗️" titulo="Reforço das chaves" valor={moeda(sim.reforcoChaves)} cor="#f59e0b" t={t} isMobile={isMobile} />
      {reforcos_pre > 0 && <ItemResumo emoji="📈" titulo={`Reforços pré — ${reforcos_pre}x de ${moeda(sim.valorReforco)}`} valor={moeda(sim.valorReforco * reforcos_pre)} cor="#f59e0b" t={t} isMobile={isMobile} />}

      {/* Total pré */}
      <div style={{ background: bgPre, border: `2px solid ${bdPre}`, borderRadius: 12, padding: "11px 14px", marginTop: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: corPre, fontSize: 13, fontWeight: 700 }}>🎯 Total pré</span>
          <div style={{ textAlign: "right" }}>
            <strong style={{ color: corPre, fontSize: 14 }}>{moeda(total_pre)}</strong>
            <span style={{ color: "#64748b", fontSize: 11, marginLeft: 8 }}>meta: {moeda(meta)}</span>
          </div>
        </div>
        <div style={{ marginTop: 8, height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${Math.min(pctMeta, 100)}%`, height: "100%", background: corPre, borderRadius: 99, transition: "width 0.35s" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11 }}>
          <span style={{ color: "#64748b" }}>Progresso da meta</span>
          <span style={{ color: corPre, fontWeight: 600 }}>
            {pctMeta.toFixed(1)}%
            {Math.abs(difMeta) > 1 && <span style={{ marginLeft: 6 }}>{difMeta > 0 ? "+" : ""}{moeda(difMeta)}</span>}
          </span>
        </div>
      </div>

      {/* PÓS */}
      <BlocoTitulo label="PÓS-ENTREGA — saldo devedor" cor="#38bdf8" />
      {parcelas_pos > 0
        ? <ItemResumo emoji="📅" titulo={`Parcelas pós — ${parcelas_pos}x de ${moeda(sim.valorParcela)}`} valor={moeda(sim.valorParcela * parcelas_pos)} cor="#38bdf8" t={t} isMobile={isMobile} />
        : <div style={{ padding: "9px 14px", borderRadius: 12, background: t.surfaceAlt, border: `1px solid ${t.border}`, fontSize: 12, color: t.textMuted, textAlign: "center" }}>📅 Sem parcelas pós-entrega</div>
      }
      {reforcos_pos > 0 && <ItemResumo emoji="📈" titulo={`Reforços pós — ${reforcos_pos}x de ${moeda(sim.valorReforco)}`} valor={moeda(sim.valorReforco * reforcos_pos)} cor="#38bdf8" t={t} isMobile={isMobile} />}

      {/* Total pós — borda mais espessa para destaque */}
      <div style={{ background: "rgba(56,189,248,0.06)", border: "2px solid rgba(56,189,248,0.45)", borderRadius: 12, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#38bdf8", fontSize: 13, fontWeight: 700 }}>🏦 Total pós</span>
        <strong style={{ color: "#38bdf8", fontSize: 14 }}>{moeda(total_pos)}</strong>
      </div>

      {/* Total geral */}
      <div style={{ background: totalGeralOk ? "rgba(74,222,128,0.10)" : "rgba(248,113,113,0.10)", border: `2px solid ${totalGeralOk ? "rgba(74,222,128,0.55)" : "rgba(248,113,113,0.55)"}`, borderRadius: 14, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
        <span style={{ color: corGeral, fontWeight: 700, fontSize: 14 }}>{totalGeralOk ? "✅ Imóvel quitado" : "⚠️ Total geral"}</span>
        <strong style={{ color: corGeral, fontSize: 16 }}>{moeda(totalGeral)}</strong>
      </div>

      {/* Data entrega */}
      <div style={{ padding: "9px 14px", borderRadius: 12, background: t.surfaceAlt, border: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
        <span style={{ color: t.textMuted, fontSize: 12 }}>📆 Previsão de entrega</span>
        <strong style={{ color: entregaFormatada ? t.text : t.textMuted, fontSize: 13 }}>{entregaFormatada || "Não informada"}</strong>
      </div>
    </div>
  );
}

// ── Calculadora ────────────────────────────────────────────
function Calculadora({ nome, sim, atualizar, id, moeda, enviarWhatsapp, t, isMobile }) {
  const [resumoAberto, setResumoAberto] = useState(false);
  const parcelaMinima = sim.parcelaMinima || 0;
  const parcelasMax   = sim.parcelasMax || sim.parcelas;

  const dataNoPassado = (() => {
    if (!sim.entregaDia || !sim.entregaMes || !sim.entregaAno) return false;
    return new Date(Number(sim.entregaAno), Number(sim.entregaMes) - 1, Number(sim.entregaDia)) < new Date();
  })();

  const valorParcelaEntrada = sim.parcelasEntrada > 1 ? sim.entradaValor / sim.parcelasEntrada : sim.entradaValor;

  const campos = (
    <div style={{ display: "grid", gap: isMobile ? 12 : 19 }}>
      <CampoTexto titulo="Unidade" valor={sim.unidade} isMobile={isMobile} onChange={(v) => atualizar(id, "unidade", v)} t={t} />
      <CampoMoeda titulo="Valor imóvel" valor={sim.valorImovel} isMobile={isMobile} onChange={(v) => atualizar(id, "valorImovel", v)} t={t} />
      <CampoMoeda
        titulo={`Entrada — ${sim.entradaMinima || 0}% · mín: ${moeda(sim.valorImovel * ((sim.entradaMinima || 0) / 100))}`}
        valor={sim.entradaValor} isMobile={isMobile} onChange={(v) => atualizar(id, "entradaValor", v)}
        validar={(v) => Math.max(v, sim.valorImovel * ((sim.entradaMinima || 0) / 100))} t={t} />
      <CampoNumero titulo="Parcelas da entrada" valor={sim.parcelasEntrada}
        isMobile={isMobile} onChange={(v) => atualizar(id, "parcelasEntrada", Number(v))} validar={(v) => Math.max(1, Math.round(v))} t={t} />
      {sim.parcelasEntrada > 1 && (
        <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 14, padding: "10px 14px", fontSize: 13, color: "#4ade80" }}>
          💳 {sim.parcelasEntrada}x de {moeda(valorParcelaEntrada)} na entrada
          <span style={{ color: "#64748b", fontSize: 11, display: "block", marginTop: 3 }}>Meses 1–{sim.parcelasEntrada}: simultâneo com parcela mensal</span>
        </div>
      )}
      <CampoNumero titulo={`Parcelas (máx: ${parcelasMax})`} valor={sim.parcelas}
        isMobile={isMobile} onChange={(v) => atualizar(id, "parcelas", Number(v))} validar={(v) => Math.min(Math.max(1, Math.round(v)), parcelasMax)} t={t} />
      <CampoMoeda titulo={`Valor parcela (mín: ${moeda(parcelaMinima)})`} valor={sim.valorParcela}
        isMobile={isMobile} onChange={(v) => atualizar(id, "valorParcela", v)} validar={(v) => Math.max(v, parcelaMinima)} t={t} />
      <CampoMoeda
        titulo={`Reforço chaves${sim.valorImovel > 0 ? ` — ${((sim.reforcoChaves / sim.valorImovel) * 100).toFixed(1)}%` : ""}`}
        valor={sim.reforcoChaves}
        isMobile={isMobile} onChange={(v) => atualizar(id, "reforcoChaves", v)} validar={(v) => Math.max(0, v)} t={t} />
      <CampoNumero titulo={`Qtd reforços anuais (máx: ${sim.qtdReforcosCadastro ?? sim.quantidadeReforcos ?? 0})`}
        valor={sim.quantidadeReforcos} isMobile={isMobile} onChange={(v) => atualizar(id, "quantidadeReforcos", Number(v))}
        validar={(v) => Math.min(Math.max(0, Math.round(v)), sim.qtdReforcosCadastro ?? sim.quantidadeReforcos ?? 0)} t={t} />
      <CampoMoeda titulo="Valor por reforço anual (pré = pós)" valor={sim.valorReforco}
        isMobile={isMobile} onChange={(v) => atualizar(id, "valorReforco", v)} validar={(v) => Math.max(0, v)} t={t} />
      <CampoNumero titulo="% meta até entrega" valor={sim.percentualEntrega}
        isMobile={isMobile} onChange={(v) => atualizar(id, "percentualEntrega", Number(v))} t={t} />
      <CampoData titulo="Data de entrega" dia={sim.entregaDia} mes={sim.entregaMes} ano={sim.entregaAno}
        isMobile={isMobile} onChangeDia={(v) => atualizar(id, "entregaDia", v)} onChangeMes={(v) => atualizar(id, "entregaMes", v)} onChangeAno={(v) => atualizar(id, "entregaAno", v)} t={t} />
      {dataNoPassado && (
        <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.35)", borderRadius: 14, padding: "12px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span>⚠️</span>
          <div>
            <strong style={{ color: "#f87171", fontSize: 13, display: "block" }}>Data de entrega no passado</strong>
            <span style={{ color: "#94a3b8", fontSize: 12 }}>Todas as parcelas alocadas no bloco pós-entrega. Verifique a data.</span>
          </div>
        </div>
      )}

      {/* Botões — separador + espaçamento equidistante */}
      <div style={{ marginTop: 20, paddingTop: 18, borderTop: `1px solid ${t.border}`, paddingBottom: 4 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => enviarWhatsapp(nome, sim)}
            style={{ flex: 1, padding: "14px 12px", borderRadius: 14, border: `1px solid ${t.btnVerdeBorder}`, background: t.btnVerdeBg, color: "#4ade80", cursor: "pointer", fontSize: isMobile ? 14 : 18, fontWeight: 700 }}>
            📲 WhatsApp
          </button>
          {isMobile && (
            <button onClick={() => setResumoAberto(true)}
              style={{ flex: 1, padding: "14px 12px", borderRadius: 14, border: `1px solid ${t.btnAzulBorder}`, background: t.btnAzulBg, color: "#60a5fa", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
              📊 Resumo
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // ── MOBILE: coluna única + overlay do resumo
  if (isMobile) {
    return (
      <>
        {campos}

        {/* Overlay do resumo financeiro — tela cheia no mobile */}
        {resumoAberto && (
          <div style={{ position: "fixed", inset: 0, background: t.overlay, zIndex: 200, display: "flex", flexDirection: "column" }}>
            {/* Header do overlay */}
            <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${t.border}`, background: t.cardBg, flexShrink: 0 }}>
              <span style={{ color: t.text, fontWeight: 700, fontSize: 16 }}>📊 Resumo Financeiro</span>
              <button onClick={() => setResumoAberto(false)}
                style={{ padding: "8px 18px", borderRadius: 12, border: `1px solid ${t.btnVermBorder}`, background: t.btnVermBg, color: "#f87171", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
                Fechar ✕
              </button>
            </div>

            {/* Conteúdo com scroll */}
            <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px 32px", background: t.bg, position: "relative" }}>
              <PainelResumo sim={sim} moeda={moeda} t={t} isMobile={isMobile} />
            </div>

            {/* Sombra no rodapé indicando scroll */}
            <div style={{ height: 32, background: `linear-gradient(to top, ${t.bg}, transparent)`, flexShrink: 0, marginTop: -32, pointerEvents: "none", position: "relative", zIndex: 1 }} />
          </div>
        )}
      </>
    );
  }

  // ── DESKTOP/TABLET: grid lado a lado (sem alterações)
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 24 }}>
      {campos}
      <div style={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 24, padding: "24px 20px" }}>
        <PainelResumo sim={sim} moeda={moeda} t={t} isMobile={isMobile} />
      </div>
    </div>
  );
}

// ── Home ───────────────────────────────────────────────────
export default function Home() {
  const isMobile = useIsMobile();
  const isSmall  = useIsSmallScreen();

  const modeloImovel = {
    id: null, nome: "", valorImovel: 500000, entradaMinima: 7, parcelasEntrada: 1,
    parcelasMaximas: 120, parcelaMinima: 2500, percentualEntrega: 60,
    reforcoChavesPercentual: 10, quantidadeReforcos: 10,
    entregaDia: "", entregaMes: "", entregaAno: "", ativo: true,
  };

  const [tema, setTema] = useState("dark");
  const t = temas[tema];
  const [imoveis, setImoveis] = useState([]);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [mostrarInativos, setMostrarInativos] = useState(false);
  const [editando, setEditando] = useState(modeloImovel);
  const [editandoAlterado, setEditandoAlterado] = useState(false);
  const [aberto, setAberto] = useState(null);
  const [simulacoes, setSimulacoes] = useState({});
  const [confirmarExclusao, setConfirmarExclusao] = useState(null);

  useEffect(() => {
    try { const s = localStorage.getItem("imoveis-v6"); if (s) setImoveis(JSON.parse(s)); } catch (e) { localStorage.removeItem("imoveis-v6"); }
    try { const t2 = localStorage.getItem("tema-v6"); if (t2) setTema(t2); } catch (e) {}
  }, []);
  useEffect(() => { try { localStorage.setItem("imoveis-v6", JSON.stringify(imoveis)); } catch (e) {} }, [imoveis]);
  useEffect(() => { try { localStorage.setItem("tema-v6", tema); } catch (e) {} }, [tema]);

  const moeda = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const calcularFases = (dia, mes, ano, nP, qtdR) => {
    if (!dia || !mes || !ano) return { parcelas_pre: nP, parcelas_pos: 0, reforcos_pre: qtdR, reforcos_pos: 0 };
    const hoje = new Date();
    const entrega = new Date(Number(ano), Number(mes) - 1, Number(dia));
    const meses = Math.max(0, (entrega.getFullYear() - hoje.getFullYear()) * 12 + (entrega.getMonth() - hoje.getMonth()));
    const pre = Math.min(meses, nP);
    const rPre = Math.min(Math.floor(meses / 12), qtdR);
    return { parcelas_pre: pre, parcelas_pos: Math.max(0, nP - pre), reforcos_pre: rPre, reforcos_pos: qtdR - rPre };
  };

  const calcularSimulacaoInicial = (im) => {
    const vI = im.valorImovel;
    const entrada = vI * (im.entradaMinima / 100);
    const chaves = vI * (im.reforcoChavesPercentual / 100);
    const pMax = im.parcelasMaximas, qtdR = im.quantidadeReforcos;
    let vP = im.parcelaMinima;
    let vR = qtdR > 0 ? (vI - entrada - chaves - vP * pMax) / qtdR : 0;
    if (vR < 0) { vR = 0; vP = pMax > 0 ? (vI - entrada - chaves) / pMax : im.parcelaMinima; }
    const fases = calcularFases(im.entregaDia, im.entregaMes, im.entregaAno, pMax, qtdR);
    return {
      unidade: "", valorImovel: vI, entradaValor: entrada, entradaMinima: im.entradaMinima,
      parcelasEntrada: im.parcelasEntrada || 1, parcelas: pMax, parcelasMax: pMax,
      parcelaMinima: im.parcelaMinima, valorParcela: vP, reforcoChaves: chaves,
      quantidadeReforcos: qtdR, qtdReforcosCadastro: qtdR, valorReforco: vR,
      percentualEntrega: im.percentualEntrega,
      entregaDia: im.entregaDia || "", entregaMes: im.entregaMes || "", entregaAno: im.entregaAno || "",
      ...fases,
    };
  };

  const gerarSimAvulsa = () => {
    const vI = 500000, pMax = 120, qtdR = 10;
    return {
      unidade: "", valorImovel: vI, entradaValor: 0, entradaMinima: 0,
      parcelasEntrada: 1, parcelas: pMax, parcelasMax: 999, parcelaMinima: 0,
      valorParcela: 0, reforcoChaves: 0,
      quantidadeReforcos: qtdR, qtdReforcosCadastro: qtdR, valorReforco: qtdR > 0 ? vI / qtdR : 0,
      percentualEntrega: 60, entregaDia: "", entregaMes: "", entregaAno: "",
      parcelas_pre: pMax, parcelas_pos: 0, reforcos_pre: qtdR, reforcos_pos: 0,
    };
  };

  const atualizarSimulacao = (id, campo, valor) => {
    setSimulacoes((prev) => {
      const atual = prev[id];
      const novo = { ...atual, [campo]: valor };

      if (campo === "valorImovel") {
        novo.entradaValor = novo.valorImovel * ((novo.entradaMinima || 0) / 100);
        const r = atual.valorImovel > 0 ? atual.reforcoChaves / atual.valorImovel : 0;
        novo.reforcoChaves = novo.valorImovel * r;
      }
      if (campo === "entradaValor") {
        const min = novo.valorImovel * ((novo.entradaMinima || 0) / 100);
        if (novo.entradaValor < min) novo.entradaValor = min;
      }
      if (campo === "parcelas") {
        const max = novo.parcelasMax || 120;
        novo.parcelas = Math.min(Math.max(1, novo.parcelas), max);
        const pre = novo.parcelas_pre ?? 0;
        novo.parcelas_pos = Math.max(0, novo.parcelas - pre);
        const totAnt = atual.valorParcela * atual.parcelas;
        novo.valorParcela = novo.parcelas > 0 ? totAnt / novo.parcelas : atual.valorParcela;
      }
      if (campo === "quantidadeReforcos") {
        novo.quantidadeReforcos = Math.max(0, novo.quantidadeReforcos);
        if (novo.quantidadeReforcos === 0) {
          novo.reforcoChaves = atual.reforcoChaves + atual.valorReforco * atual.quantidadeReforcos;
          novo.valorReforco = 0; novo.reforcos_pre = 0; novo.reforcos_pos = 0;
        } else {
          const pre = novo.reforcos_pre ?? 0;
          novo.reforcos_pre = Math.min(pre, novo.quantidadeReforcos);
          novo.reforcos_pos = novo.quantidadeReforcos - novo.reforcos_pre;
        }
      }
      if (["entregaDia", "entregaMes", "entregaAno"].includes(campo)) {
        Object.assign(novo, calcularFases(novo.entregaDia, novo.entregaMes, novo.entregaAno, novo.parcelas ?? novo.parcelasMax ?? 120, novo.quantidadeReforcos));
      }

      const pMin = novo.parcelaMinima || 0;
      const nP = novo.parcelas;
      const qtdR = novo.quantidadeReforcos;

      // Garante que valorParcela nunca fica abaixo do mínimo
      // e recalcula reforço se necessário
      const travarParcela = () => {
        if (novo.valorParcela < pMin) {
          novo.valorParcela = pMin;
          // com parcela travada, reforço absorve o restante
          if (qtdR > 0) {
            novo.valorReforco = (novo.valorImovel - novo.entradaValor - novo.reforcoChaves - pMin * nP) / qtdR;
            // se reforço ficar negativo, vai a zero e diferença para reforço chaves
            if (novo.valorReforco < 0) {
              novo.valorReforco = 0;
              novo.reforcoChaves = Math.max(0, novo.valorImovel - novo.entradaValor - pMin * nP);
            }
          } else {
            novo.valorReforco = 0;
            novo.reforcoChaves = Math.max(0, novo.valorImovel - novo.entradaValor - pMin * nP);
          }
        }
      };

      // Equação mestre: reforço fecha o imóvel
      const fechar = () => {
        if (qtdR > 0) {
          novo.valorReforco = (novo.valorImovel - novo.entradaValor - novo.reforcoChaves - novo.valorParcela * nP) / qtdR;
        } else {
          novo.valorReforco = 0;
          novo.reforcoChaves = novo.valorImovel - novo.entradaValor - novo.valorParcela * nP;
        }
      };

      if (campo === "valorParcela") {
        // trava no mínimo antes de fechar
        if (novo.valorParcela < pMin) novo.valorParcela = pMin;
        fechar();
      } else if (campo === "valorReforco") {
        const ch = novo.valorImovel - novo.entradaValor - novo.valorReforco * qtdR - novo.valorParcela * nP;
        if (ch < 0) {
          novo.reforcoChaves = 0;
          novo.valorParcela = nP > 0 ? (novo.valorImovel - novo.entradaValor - novo.valorReforco * qtdR) / nP : pMin;
          travarParcela();
        } else {
          novo.reforcoChaves = ch;
        }
      } else if (campo === "reforcoChaves") {
        fechar();
        travarParcela();
      } else if (campo === "quantidadeReforcos" && novo.quantidadeReforcos === 0) {
        novo.valorParcela = nP > 0 ? (novo.valorImovel - novo.entradaValor - novo.reforcoChaves) / nP : pMin;
        travarParcela();
      } else if (!["unidade", "parcelasEntrada", "percentualEntrega"].includes(campo)) {
        if (!["parcelas", "quantidadeReforcos"].includes(campo)) novo.valorParcela = pMin;
        fechar();
        travarParcela();
      }

      return { ...prev, [id]: novo };
    });
  };

  const enviarWhatsapp = (nome, sim) => {
    const pre = sim.parcelas_pre ?? sim.parcelas, pos = sim.parcelas_pos ?? 0;
    const rPre = sim.reforcos_pre ?? sim.quantidadeReforcos, rPos = sim.reforcos_pos ?? 0;
    const tPre = sim.entradaValor + sim.reforcoChaves + sim.valorParcela * pre + sim.valorReforco * rPre;
    const tPos = sim.valorParcela * pos + sim.valorReforco * rPos;
    const meta = sim.valorImovel * (sim.percentualEntrega / 100);
    const ent = sim.entregaDia && sim.entregaMes && sim.entregaAno ? `${sim.entregaDia}/${sim.entregaMes}/${sim.entregaAno}` : "Não informada";
    const entT = sim.parcelasEntrada > 1 ? `${sim.parcelasEntrada}x de ${moeda(sim.entradaValor / sim.parcelasEntrada)}` : "À vista";
    const txt =
      `🏠 SIMULAÇÃO IMOBILIÁRIA\n━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `📌 Imóvel: ${nome}\n🏢 Unidade: ${sim.unidade || "-"}\n💰 Valor: ${moeda(sim.valorImovel)}\n\n` +
      `━━ FLUXO ATÉ A ENTREGA ━━\n` +
      `🔑 Entrada: ${entT} = ${moeda(sim.entradaValor)}\n` +
      `📅 Parcelas pré: ${pre}x de ${moeda(sim.valorParcela)} = ${moeda(sim.valorParcela * pre)}\n` +
      `🏗️ Reforço chaves: ${moeda(sim.reforcoChaves)}\n` +
      (rPre > 0 ? `📈 Reforços pré: ${rPre}x de ${moeda(sim.valorReforco)} = ${moeda(sim.valorReforco * rPre)}\n` : "") +
      `🎯 Total pré (${sim.percentualEntrega}%): ${moeda(tPre)}\n   Meta: ${moeda(meta)}\n\n` +
      `━━ FLUXO PÓS-ENTREGA ━━\n` +
      (pos > 0 ? `📅 Parcelas pós: ${pos}x de ${moeda(sim.valorParcela)} = ${moeda(sim.valorParcela * pos)}\n` : "") +
      (rPos > 0 ? `📈 Reforços pós: ${rPos}x de ${moeda(sim.valorReforco)} = ${moeda(sim.valorReforco * rPos)}\n` : "") +
      `🏦 Total pós: ${moeda(tPos)}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━\n✅ Total geral: ${moeda(tPre + tPos)}\n📆 Entrega: ${ent}`;
    window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank");
  };

  const setEC = (c, v) => { setEditando((p) => ({ ...p, [c]: v })); setEditandoAlterado(true); };
  const salvarImovel = () => {
    if (!editando.nome) { alert("Digite o nome do imóvel"); return; }
    if (editando.id) setImoveis(imoveis.map((i) => i.id === editando.id ? editando : i));
    else setImoveis([...imoveis, { ...editando, id: Date.now() }]);
    setMostrarCadastro(false); setEditandoAlterado(false);
  };

  const ativos   = imoveis.filter((i) => i.ativo);
  const inativos = imoveis.filter((i) => !i.ativo);
  const lista    = mostrarInativos ? inativos : ativos;
  const imovelAberto = aberto && aberto !== "avulso" ? imoveis.find((i) => i.id === aberto) : null;
  const simAberta    = imovelAberto ? simulacoes[aberto] : null;
  const mostrarLista = aberto === null;
  const calculadoraAberta = aberto !== null;

  const botao  = { padding: "11px 18px", borderRadius: 14, border: `1px solid ${t.btnNeutroBorder}`, background: t.btnNeutroBg, color: t.text, cursor: "pointer", fontSize: isMobile ? 14 : 18 };
  const bVerde = { padding: "11px 18px", borderRadius: 14, border: `1px solid ${t.btnVerdeBorder}`, background: t.btnVerdeBg, color: "#4ade80", cursor: "pointer", fontSize: isMobile ? 14 : 18 };
  const bVerm  = { padding: "11px 18px", borderRadius: 14, border: `1px solid ${t.btnVermBorder}`,  background: t.btnVermBg,  color: "#f87171", cursor: "pointer", fontSize: isMobile ? 14 : 18 };
  const bLar   = { padding: "11px 18px", borderRadius: 14, border: `1px solid ${t.btnLarBorder}`,   background: t.btnLarBg,   color: "#fb923c", cursor: "pointer", fontSize: isMobile ? 14 : 18 };
  const overlay = { position: "fixed", inset: 0, background: t.overlay, display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 };
  const modal   = { width: "95%", maxWidth: 680, background: t.modalBg, borderRadius: 28, padding: isMobile ? "20px 16px" : "28px 32px", maxHeight: "90vh", overflowY: "auto", border: `1px solid ${t.border}` };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, padding: isMobile ? "12px 12px 52px" : "20px", color: t.text, fontFamily: "Arial, sans-serif", transition: "background 0.3s, color 0.3s", boxSizing: "border-box" }}>

      {/* ── HEADER — oculto quando calculadora aberta em qualquer dispositivo ── */}
      {!calculadoraAberta && (
        <div style={{ background: t.topoBg, borderRadius: isMobile ? 18 : 22, marginBottom: isMobile ? 12 : 20 }}>
          <div style={{ padding: isMobile ? "12px 14px 14px" : "16px 20px 18px" }}>
            {/* Linha: ícone + título à esquerda, toggle + ⋮ à direita */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isMobile ? 10 : 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 10 : 14 }}>
                <span style={{ fontSize: isMobile ? 30 : 44 }}>🏠</span>
                <div>
                  <div style={{ fontSize: isMobile ? 17 : 28, fontWeight: 800, color: "#fff", lineHeight: 1.2 }}>Calculadora Imobiliária</div>
                  <div style={{ fontSize: isMobile ? 12 : 19, color: "rgba(255,255,255,0.65)", marginTop: isMobile ? 2 : 3 }}>Simulador profissional de fluxo</div>
                </div>
              </div>
              {/* Toggle + ⋮ na horizontal */}
              <div style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }}>
                <button onClick={() => setTema((v) => v === "dark" ? "light" : "dark")}
                  style={{ width: isMobile ? 34 : 42, height: isMobile ? 34 : 42, borderRadius: "50%", border: `1px solid ${t.headerBtnBorder}`, background: t.headerBtnBg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
                  <span style={{ fontSize: isMobile ? 14 : 18, lineHeight: 1 }}>{tema === "dark" ? "☀️" : "🌙"}</span>
                </button>
                <button onClick={() => { if (aberto !== null) return; setMostrarInativos((v) => !v); }}
                  style={{ width: isMobile ? 34 : 42, height: isMobile ? 34 : 42, borderRadius: 10, border: mostrarInativos ? "1px solid rgba(251,146,60,0.55)" : `1px solid ${t.headerBtnBorder}`, background: mostrarInativos ? "rgba(251,146,60,0.25)" : t.headerBtnBg, color: mostrarInativos ? "#fb923c" : t.headerText, cursor: "pointer", fontSize: isMobile ? 17 : 22, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, opacity: aberto !== null ? 0.4 : 1 }}>
                  ⋮
                </button>
              </div>
            </div>
            {/* 2 botões em linha ocupando toda a largura */}
            <div style={{ display: "flex", gap: isMobile ? 8 : 10 }}>
              <button onClick={() => { if (aberto !== null) return; setEditando(modeloImovel); setEditandoAlterado(false); setMostrarCadastro(true); }}
                style={{ flex: 1, padding: isMobile ? "10px 8px" : "13px 10px", borderRadius: 12, border: `1px solid ${t.headerBtnBorder}`, background: t.headerBtnBg, color: t.headerText, cursor: "pointer", fontSize: isMobile ? 13 : 20, fontWeight: 600, opacity: aberto !== null ? 0.4 : 1, textAlign: "center" }}>
                + Cadastrar
              </button>
              <button onClick={aberto === "avulso" ? () => setAberto(null) : () => { if (aberto !== null) return; setAberto("avulso"); setSimulacoes((p) => ({ ...p, avulso: gerarSimAvulsa() })); }}
                style={{ flex: 1, padding: isMobile ? "10px 8px" : "13px 10px", borderRadius: 12, border: "1px solid rgba(34,197,94,0.55)", background: "rgba(34,197,94,0.15)", color: "#4ade80", cursor: "pointer", fontSize: isMobile ? 13 : 20, fontWeight: 600, opacity: aberto !== null && aberto !== "avulso" ? 0.4 : 1, textAlign: "center" }}>
                {aberto === "avulso" ? "✕ Fechar" : "🧮 Calculadora"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── BARRA TOPO — visível em todos os dispositivos quando calculadora aberta ── */}
      {calculadoraAberta && (
        <div style={{ marginBottom: isMobile ? 12 : 20 }}>
          {/* Linha nome + fechar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isMobile ? 8 : 12, padding: isMobile ? "6px 2px" : "6px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 12 }}>
              <span style={{ fontSize: isMobile ? 22 : 30 }}>🏠</span>
              <span style={{ fontWeight: 800, fontSize: isMobile ? 20 : 30, color: t.text, lineHeight: 1.2 }}>
                {aberto === "avulso" ? "Simulação Avulsa" : imovelAberto?.nome}
              </span>
            </div>
            <button onClick={() => setAberto(null)} style={{ ...bVerm, padding: isMobile ? "8px 14px" : "10px 18px", fontSize: isMobile ? 13 : 18 }}>
              ✕ Fechar
            </button>
          </div>
          {/* Card resumo largura total — só para imóvel cadastrado */}
          {imovelAberto && (
            <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: 14, padding: isMobile ? "10px 14px" : "14px 20px", display: "flex", alignItems: "center", boxShadow: t.cardShadow }}>
              <div style={{ textAlign: "center", flex: 1, padding: isMobile ? "0 8px 0 0" : "0 16px 0 0" }}>
                <div style={{ fontSize: isMobile ? 10 : 11, color: t.textMuted, marginBottom: 3, letterSpacing: 0.5 }}>VALOR</div>
                <strong style={{ fontSize: isMobile ? 13 : 18, color: t.text }}>{moeda(imovelAberto.valorImovel)}</strong>
              </div>
              <div style={{ width: 1, height: isMobile ? 32 : 38, background: t.border, flexShrink: 0 }} />
              <div style={{ textAlign: "center", flex: 2, padding: isMobile ? "0 8px" : "0 16px" }}>
                <div style={{ fontSize: isMobile ? 10 : 11, color: t.textMuted, marginBottom: 3, letterSpacing: 0.5 }}>ENTRADA</div>
                <strong style={{ fontSize: isMobile ? 13 : 18, color: "#4ade80" }}>{imovelAberto.entradaMinima}% · {moeda(imovelAberto.valorImovel * (imovelAberto.entradaMinima / 100))}</strong>
              </div>
              <div style={{ width: 1, height: isMobile ? 32 : 38, background: t.border, flexShrink: 0 }} />
              <div style={{ textAlign: "center", flex: 1, padding: isMobile ? "0 0 0 8px" : "0 0 0 16px" }}>
                <div style={{ fontSize: isMobile ? 10 : 11, color: t.textMuted, marginBottom: 3, letterSpacing: 0.5 }}>PARCELAS</div>
                <strong style={{ fontSize: isMobile ? 13 : 18, color: t.text }}>{imovelAberto.parcelasMaximas}x</strong>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── MODAL EXCLUSÃO ── */}
      {confirmarExclusao && (
        <div style={overlay}>
          <div style={{ ...modal, maxWidth: 420, textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🗑️</div>
            <h2 style={{ margin: "0 0 12px 0", fontSize: 20, fontWeight: 700, color: t.text }}>Confirmar exclusão</h2>
            <p style={{ color: t.textMuted, marginBottom: 28, lineHeight: 1.6 }}>Esta ação é <strong style={{ color: "#f87171" }}>irreversível</strong>.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => setConfirmarExclusao(null)} style={botao}>Cancelar</button>
              <button onClick={() => { setImoveis(imoveis.filter((i) => i.id !== confirmarExclusao)); if (aberto === confirmarExclusao) setAberto(null); setConfirmarExclusao(null); }} style={bVerm}>Excluir</button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL CADASTRO ── */}
      {mostrarCadastro && (
        <div style={overlay}>
          <div style={{ ...modal, paddingBottom: isMobile ? 32 : 28 }}>
            {/* Header do modal com título e botão X */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: t.text }}>{editando.id ? "Editar imóvel" : "Novo imóvel"}</h2>
              <button onClick={() => { setMostrarCadastro(false); setEditandoAlterado(false); }}
                style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.08)", color: "#f87171", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, flexShrink: 0 }}>
                ✕
              </button>
            </div>
            <div style={{ display: "grid", gap: 14 }}>

              <CampoTexto titulo="Nome do imóvel" valor={editando.nome} isMobile={isMobile} onChange={(v) => setEC("nome", v)} t={t} />

              {isSmall ? (
                // TELA PEQUENA (< 500px) — lista única
                <>
                  <CampoMoeda titulo="Valor do imóvel" valor={editando.valorImovel} isMobile={isMobile} onChange={(v) => setEC("valorImovel", v)} t={t} />
                  <CampoMoeda titulo="Parcela mínima" valor={editando.parcelaMinima} isMobile={isMobile} onChange={(v) => setEC("parcelaMinima", v)} t={t} />
                  <CampoNumero titulo="Entrada mínima %" valor={editando.entradaMinima} isMobile={isMobile} onChange={(v) => setEC("entradaMinima", Number(v))} validar={(v) => Math.min(Math.max(0, Math.round(v)), 100)} t={t} />
                  <CampoNumero titulo="Parcelas da entrada" valor={editando.parcelasEntrada} isMobile={isMobile} onChange={(v) => setEC("parcelasEntrada", Number(v))} validar={(v) => Math.max(1, Math.round(v))} t={t} />
                  {editando.parcelasEntrada > 1 && editando.valorImovel > 0 && (
                    <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 12, padding: "10px 14px", fontSize: 13, color: "#4ade80" }}>
                      💳 {editando.parcelasEntrada}x de {moeda((editando.valorImovel * (editando.entradaMinima / 100)) / editando.parcelasEntrada)} na entrada
                    </div>
                  )}
                  <CampoNumero titulo="Parcelas máximas" valor={editando.parcelasMaximas} isMobile={isMobile} onChange={(v) => setEC("parcelasMaximas", Number(v))} validar={(v) => Math.max(1, Math.round(v))} t={t} />
                  <CampoNumero titulo="% meta até entrega" valor={editando.percentualEntrega} isMobile={isMobile} onChange={(v) => setEC("percentualEntrega", Number(v))} validar={(v) => Math.min(Math.max(1, Math.round(v)), 100)} t={t} />
                  <CampoNumero titulo="% reforço chaves" valor={editando.reforcoChavesPercentual} isMobile={isMobile} onChange={(v) => setEC("reforcoChavesPercentual", Number(v))} validar={(v) => Math.min(Math.max(0, Math.round(v)), 100)} t={t} />
                  <CampoNumero titulo="Quantidade de reforços anuais" valor={editando.quantidadeReforcos} isMobile={isMobile} onChange={(v) => setEC("quantidadeReforcos", Number(v))} validar={(v) => Math.max(0, Math.round(v))} t={t} />
                </>
              ) : (
                // TABLET/DESKTOP (>= 500px) — grids de colunas
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <CampoMoeda titulo="Valor do imóvel" valor={editando.valorImovel} isMobile={isMobile} onChange={(v) => setEC("valorImovel", v)} t={t} />
                    <CampoMoeda titulo="Parcela mínima" valor={editando.parcelaMinima} isMobile={isMobile} onChange={(v) => setEC("parcelaMinima", v)} t={t} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    <CampoNumero titulo="Entrada %" valor={editando.entradaMinima} isMobile={isMobile} onChange={(v) => setEC("entradaMinima", Number(v))} validar={(v) => Math.min(Math.max(0, Math.round(v)), 100)} t={t} />
                    <CampoNumero titulo="Nº parcelas entrada" valor={editando.parcelasEntrada} isMobile={isMobile} onChange={(v) => setEC("parcelasEntrada", Number(v))} validar={(v) => Math.max(1, Math.round(v))} t={t} />
                    <CampoNumero titulo="Parcelas máx" valor={editando.parcelasMaximas} isMobile={isMobile} onChange={(v) => setEC("parcelasMaximas", Number(v))} validar={(v) => Math.max(1, Math.round(v))} t={t} />
                  </div>
                  {editando.parcelasEntrada > 1 && editando.valorImovel > 0 && (
                    <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 12, padding: "10px 14px", fontSize: 13, color: "#4ade80" }}>
                      💳 {editando.parcelasEntrada}x de {moeda((editando.valorImovel * (editando.entradaMinima / 100)) / editando.parcelasEntrada)} na entrada
                    </div>
                  )}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    <CampoNumero titulo="% até entrega" valor={editando.percentualEntrega} isMobile={isMobile} onChange={(v) => setEC("percentualEntrega", Number(v))} validar={(v) => Math.min(Math.max(1, Math.round(v)), 100)} t={t} />
                    <CampoNumero titulo="% reforço chaves" valor={editando.reforcoChavesPercentual} isMobile={isMobile} onChange={(v) => setEC("reforcoChavesPercentual", Number(v))} validar={(v) => Math.min(Math.max(0, Math.round(v)), 100)} t={t} />
                    <CampoNumero titulo="Qtd reforços" valor={editando.quantidadeReforcos} isMobile={isMobile} onChange={(v) => setEC("quantidadeReforcos", Number(v))} validar={(v) => Math.max(0, Math.round(v))} t={t} />
                  </div>
                </>
              )}

              <CampoData titulo="Data de entrega" dia={editando.entregaDia} mes={editando.entregaMes} ano={editando.entregaAno}
                isMobile={isMobile} onChangeDia={(v) => setEC("entregaDia", v)} onChangeMes={(v) => setEC("entregaMes", v)} onChangeAno={(v) => setEC("entregaAno", v)} t={t} />

            </div>
            <div style={{ marginTop: 24, paddingTop: 18, borderTop: `1px solid ${t.border}`, paddingBottom: 4 }}>
              {editando.id && (
                <button onClick={() => setEC("ativo", !editando.ativo)} style={{ ...editando.ativo ? bVerde : bVerm, width: "100%", textAlign: "center", marginBottom: 10 }}>
                  {editando.ativo ? "Ativo" : "Inativo"}
                </button>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={salvarImovel} style={{ ...bVerde, flex: 1, textAlign: "center" }}>
                  {editando.id ? "Salvar edição" : "Salvar"}
                </button>
                <button onClick={() => { setMostrarCadastro(false); setEditandoAlterado(false); }} style={{ ...botao, flex: 1, textAlign: "center" }}>
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CALCULADORA AVULSA ── */}
      {aberto === "avulso" && simulacoes["avulso"] && (
        <div style={{ background: t.cardBg, borderRadius: isMobile ? 18 : 24, border: `1px solid ${t.border}`, overflow: "hidden", boxShadow: t.cardShadow }}>
          <div style={{ padding: isMobile ? "12px" : "24px" }}>
            <Calculadora nome="Simulação Avulsa" sim={simulacoes["avulso"]} atualizar={atualizarSimulacao} id="avulso" moeda={moeda} enviarWhatsapp={enviarWhatsapp} t={t} isMobile={isMobile} />
          </div>
        </div>
      )}

      {/* ── IMÓVEL ABERTO ── */}
      {imovelAberto && simAberta && (
        <div style={{ background: t.cardBg, borderRadius: isMobile ? 18 : 24, overflow: "hidden", border: `1px solid ${t.border}`, boxShadow: t.cardShadow }}>
          <div style={{ padding: isMobile ? "12px" : "24px" }}>
            <Calculadora nome={imovelAberto.nome} sim={simAberta} atualizar={atualizarSimulacao} id={imovelAberto.id} moeda={moeda} enviarWhatsapp={enviarWhatsapp} t={t} isMobile={isMobile} />
          </div>
        </div>
      )}

      {/* ── LISTA ── */}
      {mostrarLista && (
        <div style={{ display: "grid", gap: isMobile ? 10 : 20 }}>

          {/* Título da seção — só aparece com imóveis cadastrados */}
          {lista.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: isMobile ? "2px 2px" : "2px 4px" }}>
              <span style={{ fontSize: isMobile ? 16 : 18 }}>{mostrarInativos ? "🗂️" : "🏠"}</span>
              <h2 style={{ margin: 0, fontSize: isMobile ? 15 : 18, fontWeight: 700, color: t.text }}>
                {mostrarInativos ? "Imóveis Inativos" : "Imóveis Ativos"}
              </h2>
              <span style={{ fontSize: isMobile ? 12 : 13, color: t.textMuted }}>— {lista.length} {lista.length === 1 ? "imóvel" : "imóveis"}</span>
            </div>
          )}

          {/* Banner inativos quando lista vazia */}
          {mostrarInativos && lista.length === 0 && (
            <div style={{ padding: "10px 16px", background: t.bannerBg, border: `1px solid ${t.bannerBorder}`, borderRadius: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🗂️</span>
              <span style={{ color: "#f87171", fontWeight: 700, fontSize: 15 }}>Imóveis Inativos</span>
              <span style={{ color: t.textMuted, fontSize: 13 }}>— nenhum encontrado</span>
            </div>
          )}
          {lista.length === 0 && (
            <div style={{ textAlign: "center", padding: isMobile ? "28px 20px" : "48px 20px", color: t.textMuted }}>
              <div style={{ fontSize: isMobile ? 28 : 36, marginBottom: 10 }}>🏠</div>
              <p style={{ fontSize: isMobile ? 14 : 17, fontWeight: 600 }}>{mostrarInativos ? "Nenhum imóvel inativo" : "Nenhum imóvel cadastrado"}</p>
              {!mostrarInativos && <p style={{ marginTop: 6, fontSize: 12 }}>Toque em "Cadastrar imóvel" para começar</p>}
            </div>
          )}
          {lista.map((item) => {
            const entV = item.valorImovel * (item.entradaMinima / 100);
            return (
              <div key={item.id} style={{ background: t.cardBg, borderRadius: isMobile ? 16 : 24, overflow: "hidden", border: `1px solid ${t.border}`, boxShadow: t.cardShadow }}>
                <div style={{ padding: isMobile ? "12px 14px" : "24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h2 style={{ margin: "0 0 6px 0", fontSize: isMobile ? 15 : 24, fontWeight: 700, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.nome}</h2>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? 10 : 16, fontSize: isMobile ? 12 : 17 }}>
                      <span>💰 <strong style={{ color: t.text }}>{moeda(item.valorImovel)}</strong></span>
                      <span>💵 <strong style={{ color: "#4ade80" }}>{item.entradaMinima}% · {moeda(entV)}</strong></span>
                      <span>📅 <strong style={{ color: t.text }}>{item.parcelasMaximas}x</strong></span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "row", gap: 8, flexShrink: 0 }}>
                    {mostrarInativos ? (
                      <>
                        <button onClick={() => setImoveis(imoveis.map((i) => i.id === item.id ? { ...i, ativo: true } : i))} style={{ ...bVerde, padding: isMobile ? "8px 12px" : "11px 18px", fontSize: isMobile ? 12 : 14 }}>Ativar</button>
                        <button onClick={() => { setEditando({ ...item }); setEditandoAlterado(false); setMostrarCadastro(true); }} style={{ ...botao, padding: isMobile ? "8px 12px" : "11px 18px", fontSize: isMobile ? 12 : 14 }}>Editar</button>
                        <button onClick={() => setConfirmarExclusao(item.id)} style={{ ...bVerm, padding: isMobile ? "8px 12px" : "11px 18px", fontSize: isMobile ? 12 : 14 }}>Excluir</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setEditando({ ...item }); setEditandoAlterado(false); setMostrarCadastro(true); }} style={{ ...botao, padding: isMobile ? "8px 12px" : "11px 18px", fontSize: isMobile ? 12 : 14 }}>Editar</button>
                        <button onClick={() => { setSimulacoes((p) => ({ ...p, [item.id]: calcularSimulacaoInicial(item) })); setAberto(item.id); }} style={{ ...bVerde, padding: isMobile ? "8px 12px" : "11px 18px", fontSize: isMobile ? 12 : 14 }}>Abrir</button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
