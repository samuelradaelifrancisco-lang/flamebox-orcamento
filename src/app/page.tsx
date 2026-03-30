import Image from "next/image";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-6 tracking-tight">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="glow-border rounded-2xl bg-surface-2 border border-border p-6 md:p-8">
        {children}
      </div>
    </section>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-border last:border-0">
      <span className="text-neutral-400 text-sm">{label}</span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}

function PecaRow({ qty, name, price, link }: { qty: string; name: string; price: string; link?: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-border last:border-0 gap-1">
      <div className="flex items-start gap-3">
        <span className="text-flame-500 font-mono font-bold text-sm min-w-[40px]">{qty}</span>
        <div>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-white hover:text-flame-400 transition-colors text-sm">
              {name}
            </a>
          ) : (
            <span className="text-white text-sm">{name}</span>
          )}
        </div>
      </div>
      <span className="text-flame-400 font-mono font-semibold text-sm ml-[52px] sm:ml-0">{price}</span>
    </div>
  );
}

function FlowStep({ num, text }: { num: number; text: string }) {
  return (
    <div className="flex items-start gap-4 py-3">
      <div className="w-8 h-8 rounded-full bg-flame-500/20 border border-flame-500/40 flex items-center justify-center shrink-0">
        <span className="text-flame-400 font-bold text-xs">{num}</span>
      </div>
      <span className="text-neutral-300 text-sm leading-relaxed pt-1">{text}</span>
    </div>
  );
}

function CervejaRow({ name, custo, venda, margem, pct }: { name: string; custo: string; venda: string; margem: string; pct: string }) {
  return (
    <div className="grid grid-cols-5 gap-2 py-3 border-b border-border last:border-0 text-sm">
      <span className="text-white font-medium col-span-1">{name}</span>
      <span className="text-neutral-400 text-right">{custo}</span>
      <span className="text-white text-right">{venda}</span>
      <span className="text-flame-400 font-semibold text-right">{margem}</span>
      <span className="text-flame-500 font-mono text-right">{pct}</span>
    </div>
  );
}

function FaseCard({ num, title, items }: { num: string; title: string; items: string[] }) {
  return (
    <div className="bg-surface-3 rounded-xl border border-border p-5">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-flame-500 font-mono font-bold text-lg">{num}</span>
        <h4 className="text-white font-semibold text-sm">{title}</h4>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-neutral-400 text-xs flex items-start gap-2">
            <span className="text-flame-500/60 mt-0.5">&#9656;</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-flame-500/5 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto px-6 pt-16 pb-12 relative">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <Image src="/logo.png" alt="FlameBox" width={56} height={56} className="rounded-xl" />
                <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                  <span className="gradient-text">FLAMEBOX</span>
                </h1>
              </div>
              <p className="text-lg text-neutral-400 mb-2 font-light">Vending Machine de Cerveja</p>
              <p className="text-sm text-neutral-500 mb-8">
                Verificacao biometrica de identidade + pagamento digital
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-3 py-1.5 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-xs font-medium">
                  PIX + Cartao
                </span>
                <span className="px-3 py-1.5 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-xs font-medium">
                  Biometria 18+
                </span>
                <span className="px-3 py-1.5 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-xs font-medium">
                  80 Latas
                </span>
                <span className="px-3 py-1.5 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-xs font-medium">
                  Refrigerada
                </span>
              </div>
            </div>
            <div className="w-64 md:w-80 shrink-0">
              <Image
                src="/concept.png"
                alt="FlameBox Concept"
                width={320}
                height={500}
                className="rounded-2xl border border-border shadow-2xl shadow-flame-500/10"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glow-line w-full" />

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* SOBRE */}
        <Section title="SOBRE O PROJETO">
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            Maquina de venda automatica de cerveja (lata 473ml) com verificacao biometrica de idade (18+) e pagamento 100% digital.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            Desenvolvido e mantido por <span className="text-white font-semibold">Samuel</span>, desenvolvedor senior full-stack com experiencia em montagem de sistemas embarcados e projetos de hardware. Responsavel por toda a montagem, programacao, manutencao e operacao das maquinas.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed">
            Todo faturamento e recebido nas contas da <span className="text-flame-400 font-semibold">Flame</span> (pagamento digital via PIX e cartao).
          </p>
        </Section>

        {/* SPECS */}
        <Section title="ESPECIFICACOES DA MAQUINA">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Spec label="Colunas" value="8 colunas" />
              <Spec label="Latas por coluna" value="10 unidades (473ml)" />
              <Spec label="Capacidade total" value="80 latas" />
              <Spec label="Refrigeracao" value="Peltier + isolamento" />
            </div>
            <div>
              <Spec label="Tela" value='Touch capacitiva 7"' />
              <Spec label="Biometria" value="Reconhecimento facial 18+" />
              <Spec label="Pagamento" value="PIX + Cartao (Flame)" />
              <Spec label="Dimensoes" value="68 x 103 x 30 cm" />
            </div>
          </div>
        </Section>

        {/* FLUXO */}
        <Section title="FLUXO DE USO">
          <div className="grid md:grid-cols-2 gap-0 md:gap-8">
            <div>
              <FlowStep num={1} text="Cliente coloca o rosto no leitor biometrico" />
              <FlowStep num={2} text='Sistema verifica se o cliente esta cadastrado e tem 18+' />
              <FlowStep num={3} text='Se nao cadastrado: tela mostra "Cadastre-se no app"' />
              <FlowStep num={4} text="Se verificado 18+: tela mostra os produtos disponiveis" />
              <FlowStep num={5} text="Cliente toca na cerveja desejada na tela" />
            </div>
            <div>
              <FlowStep num={6} text="Tela gera QR Code PIX (conta Flame)" />
              <FlowStep num={7} text="Cliente paga com celular" />
              <FlowStep num={8} text="Sistema confirma pagamento e libera servo" />
              <FlowStep num={9} text="Lata cai na bandeja" />
              <FlowStep num={10} text='Tela mostra "Retire sua cerveja"' />
            </div>
          </div>
        </Section>

        {/* PECAS ELETROGATE */}
        <Section title="COMPONENTES - ELETROGATE">
          <PecaRow qty="16x" name="Servo MG995 Metalico 180deg Tower Pro" price="R$ 621,76" link="https://www.eletrogate.com/servo-towerpro-mg995-metalico-180" />
          <PecaRow qty="1x" name="PCA9685 driver servo 16ch I2C" price="R$ 25,00" link="https://www.eletrogate.com/modulo-pwm-pca9685-i2c-16-canais-para-servo" />
          <PecaRow qty="2x" name="Pastilha Peltier TEC1-12706" price="R$ 56,80" link="https://www.eletrogate.com/pastilha-termoeletrica-peltier-tec1-12706" />
          <PecaRow qty="1x" name="DHT22 sensor temperatura" price="R$ 14,16" link="https://www.eletrogate.com/sensor-de-umidade-e-temperatura-dht22-am2302" />
          <PecaRow qty="1x" name="Sensor IR E18-D80NK" price="R$ 27,46" link="https://www.eletrogate.com/sensor-infravermelho-e18-d80nk-npn" />
          <PecaRow qty="1x" name="Buzzer ativo 5V" price="R$ 2,18" link="https://www.eletrogate.com/buzzer-ativo-5v" />
          <PecaRow qty="2x" name="Jumpers macho/femea 40un 20cm" price="R$ 18,80" link="https://www.eletrogate.com/jumpers-macho-femea-40-unidades-de-20-cm" />
          <PecaRow qty="1x" name="Placa perfurada 10x15cm" price="R$ 17,96" link="https://www.eletrogate.com/placa-fenolite-perfurada-10x15cm" />
          <PecaRow qty="2x" name="Regulador LM2596 step-down" price="R$ 15,80" link="https://www.eletrogate.com/modulo-regulador-de-tensao-step-down-lm2596" />
          <PecaRow qty="1x" name="Leitor Biometrico DY50" price="R$ 113,90" link="https://www.eletrogate.com/modulo-leitor-biometrico-impressao-digital-dy50" />
          <div className="mt-6 pt-4 border-t border-flame-500/30 flex justify-between items-center">
            <span className="text-neutral-400 text-sm font-medium">Subtotal Eletrogate</span>
            <span className="text-flame-400 font-bold text-xl">R$ 913,82</span>
          </div>
        </Section>

        {/* PECAS MERCADOLIVRE */}
        <Section title="PECAS - MERCADO LIVRE">
          <PecaRow qty="1x" name="Fonte chaveada 12V 15A colmeia" price="R$ 46,95" />
          <PecaRow qty="2x" name="Dissipador termoeletrico + cooler duplo + Peltier 12V" price="R$ 245,44" />
          <PecaRow qty="1x" name="Placas isopor EPS 5cm (5 placas 50x100cm)" price="R$ 139,52" />
          <PecaRow qty="1x" name="Isopor EPS 1cm (25 placas)" price="R$ 49,97" />
          <PecaRow qty="1x" name="Barra conector borne 12 vias 10mm (10 pecas)" price="R$ 47,45" />
          <PecaRow qty="1x" name="Kit porta fusivel + fusivel 20A" price="R$ 19,50" />
          <PecaRow qty="1x" name="10x Porta fusivel cabo 4mm com fusivel lamina" price="R$ 39,85" />
          <PecaRow qty="10x" name="Fio eletrico 1.5mm cabo flexivel rolo 100m vermelho" price="R$ 389,40" />
          <div className="mt-6 pt-4 border-t border-flame-500/30 flex justify-between items-center">
            <span className="text-neutral-400 text-sm font-medium">Subtotal MercadoLivre</span>
            <span className="text-flame-400 font-bold text-xl">R$ 978,08</span>
          </div>
        </Section>

        {/* FERRAMENTAS */}
        <Section title="FERRAMENTAS">
          <PecaRow qty="1x" name="Kit ferro de solda 60W com estanho e suporte" price="R$ 25,12" />
          <PecaRow qty="1x" name="Solda fio estanho 10g 0.8mm" price="R$ 22,98" />
          <PecaRow qty="1x" name="Pasta para soldar Cobix 110g" price="R$ 29,00" />
          <PecaRow qty="1x" name="Multimetro digital profissional" price="R$ 32,95" />
          <PecaRow qty="2x" name="Alicate descascador de fios automatico" price="R$ 66,28" />
          <PecaRow qty="1x" name="Kit tubo termo retratil (preto e vermelho)" price="R$ 41,98" />
          <div className="mt-6 pt-4 border-t border-flame-500/30 flex justify-between items-center">
            <span className="text-neutral-400 text-sm font-medium">Subtotal Ferramentas</span>
            <span className="text-flame-400 font-bold text-xl">R$ 218,31</span>
          </div>
        </Section>

        {/* SERRALHERIA */}
        <Section title="SERRALHERIA">
          <PecaRow qty="1x" name="Chapa aco 1.2mm (serralheiro fornece)" price="incl." />
          <PecaRow qty="1x" name="Dobradica piano 100cm" price="incl." />
          <PecaRow qty="1x" name="Fechadura yale pequena" price="incl." />
          <PecaRow qty="4x" name="Pes niveladores M8" price="incl." />
          <PecaRow qty="1x" name="Kit parafusos M3/M4 sortidos" price="incl." />
          <div className="mt-6 pt-4 border-t border-flame-500/30 flex justify-between items-center">
            <span className="text-neutral-400 text-sm font-medium">Estimativa serralheria (material + mao de obra)</span>
            <span className="text-flame-400 font-bold text-xl">R$ 300,00</span>
          </div>
        </Section>

        {/* ORCAMENTO TOTAL */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 tracking-tight">
            <span className="gradient-text">ORCAMENTO TOTAL</span>
          </h2>
          <div className="rounded-2xl bg-gradient-to-br from-flame-500/10 via-surface-2 to-surface-2 border border-flame-500/30 p-6 md:p-8 glow-border">
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-2">
                <span className="text-neutral-300">Componentes Eletrogate</span>
                <span className="text-white font-semibold">R$ 913,82</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-neutral-300">Pecas MercadoLivre</span>
                <span className="text-white font-semibold">R$ 978,08</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-neutral-300">Ferramentas</span>
                <span className="text-white font-semibold">R$ 218,31</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-neutral-300">Tela touch capacitiva</span>
                <span className="text-white font-semibold">~ R$ 200,00</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-neutral-300">Serralheria</span>
                <span className="text-white font-semibold">~ R$ 300,00</span>
              </div>
            </div>
            <div className="border-t-2 border-flame-500/50 pt-6 flex justify-between items-center">
              <span className="text-white text-xl font-bold">TOTAL POR MAQUINA</span>
              <span className="text-3xl md:text-4xl font-black gradient-text">R$ 2.610</span>
            </div>
          </div>
        </section>

        {/* BIOMETRIA */}
        <Section title="VERIFICACAO BIOMETRICA">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Cadastro (primeiro uso)</h4>
              <FlowStep num={1} text="Cliente baixa o app (ou acessa site)" />
              <FlowStep num={2} text="Envia foto do documento (RG/CNH) + selfie" />
              <FlowStep num={3} text="Sistema valida idade (18+) e identidade" />
              <FlowStep num={4} text="Cliente vai na maquina e registra a digital" />
              <FlowStep num={5} text="Digital fica vinculada ao cadastro verificado" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Compra (uso normal)</h4>
              <FlowStep num={1} text="Cliente coloca o dedo no leitor" />
              <FlowStep num={2} text="ESP32 verifica digital no banco local" />
              <FlowStep num={3} text="Se reconhecido e 18+: libera tela de compra" />
              <FlowStep num={4} text='Se nao reconhecido: tela mostra "Cadastre-se primeiro"' />
              <div className="mt-4 p-4 rounded-lg bg-flame-500/5 border border-flame-500/20">
                <p className="text-xs text-neutral-400">
                  <span className="text-flame-400 font-semibold">Escalabilidade:</span> Com servidor central, o ESP32 consulta via WiFi um banco maior. Novas digitais substituem as menos usadas automaticamente.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* PAGAMENTO */}
        <Section title="PAGAMENTO DIGITAL - FLAME">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              {["Todo pagamento via PIX e cartao", "QR Code gerado na tela da maquina", "Dinheiro cai direto na conta Flame", "Sem dinheiro fisico, sem troco, sem moedeiro", "Relatorio de vendas em tempo real", "Conciliacao automatica"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-flame-500">&#9656;</span>
                  <span className="text-neutral-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <div className="bg-surface-3 rounded-xl border border-border p-5">
              <h4 className="text-white font-semibold text-sm mb-3">Integracao tecnica</h4>
              <div className="space-y-2 text-xs text-neutral-400">
                <p>ESP32 faz request HTTPS para API da Flame</p>
                <p>Recebe QR Code PIX</p>
                <p>Exibe na tela touch</p>
                <p>Faz polling ate confirmar pagamento</p>
                <p>Confirma e libera servo</p>
              </div>
            </div>
          </div>
        </Section>

        {/* MONTAGEM */}
        <Section title="MONTAGEM">
          <p className="text-neutral-400 text-sm mb-6">Responsabilidade do <span className="text-white font-semibold">Samuel</span></p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FaseCard num="01" title="Serralheria" items={["Caixa 68x103x30cm, chapa 1.2mm", "Trilhos internos com cantoneira L inclinada 10 graus", "16 furos para eixo dos servos", "Dobradica piano 100cm, fechadura", "Pintura eletrostatica"]} />
            <FaseCard num="02" title="Isolamento" items={["Forrar interior com isopor EPS 5cm", "Camada extra de 1cm onde necessario", "Aberturas para Peltier e ventilacao"]} />
            <FaseCard num="03" title="Mecanica" items={["Fixar servos na traseira", "Montar canais de lata com inclinacao", "Instalar bandeja de retirada", "Instalar dissipadores + Peltier"]} />
            <FaseCard num="04" title="Eletronica" items={["Montar ESP32 + tela no painel", "Conectar PCA9685 nos 16 servos", "Instalar leitor biometrico DY50", "Ligar fonte 12V -> LM2596 -> ESP32"]} />
            <FaseCard num="05" title="Software" items={["Firmware ESP32 (Arduino/PlatformIO)", "Interface touch + QR Code", "Integracao biometrica DY50", "Integracao PIX via API Flame", "Monitoramento remoto"]} />
            <FaseCard num="06" title="Testes" items={["Testar cada servo individualmente", "Testar biometria (cadastro + verificacao)", "Ciclo completo: biometria -> PIX -> dispensa", "Refrigeracao: meta 5-8 graus", "Reconexao WiFi automatica"]} />
          </div>
        </Section>

        {/* MANUTENCAO */}
        <Section title="MANUTENCAO">
          <p className="text-neutral-400 text-sm mb-6">Responsabilidade do <span className="text-white font-semibold">Samuel</span></p>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Semanal</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Reabastecer cervejas (2-3x por semana)</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Checar temperatura interna no app</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Limpar exterior</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Mensal</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Limpar leitor biometrico</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Verificar servos (desgaste)</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Limpar dissipadores de poeira</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Verificar conexoes/fios soltos</li>
                <li className="flex items-start gap-2"><span className="text-flame-500 mt-0.5">&#9656;</span>Relatorio financeiro</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* MODELO DE NEGOCIO */}
        <Section title="MODELO DE NEGOCIO">
          <h4 className="text-white font-semibold text-sm mb-4">Mix de produtos (8 colunas)</h4>
          <div className="overflow-x-auto mb-8">
            <div className="min-w-[500px]">
              <div className="grid grid-cols-5 gap-2 py-2 border-b border-flame-500/30 text-xs text-neutral-500 font-medium">
                <span>Produto</span>
                <span className="text-right">Custo</span>
                <span className="text-right">Venda</span>
                <span className="text-right">Margem</span>
                <span className="text-right">%</span>
              </div>
              <CervejaRow name="Brahma" custo="R$3,50" venda="R$8,99" margem="R$5,49" pct="61%" />
              <CervejaRow name="Skol" custo="R$3,50" venda="R$8,99" margem="R$5,49" pct="61%" />
              <CervejaRow name="Budweiser" custo="R$4,50" venda="R$9,99" margem="R$5,49" pct="55%" />
              <CervejaRow name="Heineken" custo="R$6,00" venda="R$12,99" margem="R$6,99" pct="54%" />
              <CervejaRow name="Corona" custo="R$7,00" venda="R$14,99" margem="R$7,99" pct="53%" />
              <CervejaRow name="Spaten" custo="R$5,00" venda="R$10,99" margem="R$5,99" pct="54%" />
              <CervejaRow name="Original" custo="R$4,50" venda="R$9,99" margem="R$5,49" pct="55%" />
              <CervejaRow name="Eisenbahn" custo="R$5,50" venda="R$11,99" margem="R$6,49" pct="54%" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-surface-3 rounded-xl border border-border p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">Custo medio</p>
              <p className="text-white font-bold text-lg">R$ 4,94</p>
            </div>
            <div className="bg-surface-3 rounded-xl border border-border p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">Venda media</p>
              <p className="text-white font-bold text-lg">R$ 11,11</p>
            </div>
            <div className="bg-surface-3 rounded-xl border border-flame-500/30 p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">Margem media</p>
              <p className="text-flame-400 font-bold text-lg">R$ 6,18 (56%)</p>
            </div>
          </div>

          <h4 className="text-white font-semibold text-sm mb-4">Projecao mensal (conservador - 15 vendas/dia)</h4>
          <div className="bg-surface-3 rounded-xl border border-border p-5 space-y-3 mb-8">
            <div className="flex justify-between text-sm"><span className="text-neutral-400">Faturamento (330 vendas)</span><span className="text-white">R$ 3.666</span></div>
            <div className="flex justify-between text-sm"><span className="text-neutral-400">Custo produtos</span><span className="text-neutral-400">- R$ 1.630</span></div>
            <div className="flex justify-between text-sm"><span className="text-neutral-400">Comissao espaco (10%)</span><span className="text-neutral-400">- R$ 367</span></div>
            <div className="flex justify-between text-sm"><span className="text-neutral-400">Taxa PIX (~2%)</span><span className="text-neutral-400">- R$ 73</span></div>
            <div className="flex justify-between text-sm"><span className="text-neutral-400">Energia + Transporte + Manutencao</span><span className="text-neutral-400">- R$ 230</span></div>
            <div className="border-t border-flame-500/30 pt-3 flex justify-between">
              <span className="text-white font-semibold">Lucro liquido</span>
              <span className="text-flame-400 font-bold text-xl">R$ 1.366/mes</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-flame-500/10 to-surface-3 rounded-xl border border-flame-500/20 p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">Payback</p>
              <p className="text-flame-400 font-black text-2xl">1.9 meses</p>
            </div>
            <div className="bg-surface-3 rounded-xl border border-border p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">5 maquinas - lucro mensal</p>
              <p className="text-white font-bold text-xl">R$ 6.830</p>
            </div>
            <div className="bg-surface-3 rounded-xl border border-border p-5 text-center">
              <p className="text-neutral-500 text-xs mb-1">5 maquinas - lucro anual</p>
              <p className="text-white font-bold text-xl">R$ 81.960</p>
            </div>
          </div>
        </Section>

        {/* LEGAL */}
        <Section title="PONTOS DE ATENCAO LEGAL">
          <ul className="space-y-3">
            {[
              "Obrigatorio verificacao de idade 18+ (leitor biometrico cobre isso)",
              "Proibido venda para menores (Lei 13.106/2015)",
              "Licenca para venda de bebida alcoolica",
              'Rotulo de "Venda proibida para menores de 18 anos" visivel na maquina',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                <span className="text-flame-500 mt-0.5">&#9656;</span>
                {item}
              </li>
            ))}
          </ul>
        </Section>

      </div>

      {/* FOOTER */}
      <div className="glow-line w-full" />
      <footer className="py-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Image src="/logo.png" alt="Flame" width={28} height={28} className="rounded-lg" />
          <span className="gradient-text font-bold text-lg">FLAMEBOX</span>
        </div>
        <p className="text-neutral-600 text-xs">
          Desenvolvido por Samuel &middot; Powered by Flame
        </p>
      </footer>
    </main>
  );
}
