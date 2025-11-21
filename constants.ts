import { Smartphone, Battery, Wifi, Camera, Zap, ShieldCheck, Truck, Clock } from 'lucide-react';
import { ServiceItem, Testimonial, FAQItem, Benefit } from './types';

export const COMPANY_NAME = "TechFix Premium";
export const WHATSAPP_NUMBER = "5511999999999"; // Exemplo
export const WHATSAPP_MESSAGE = "Olá! Gostaria de um orçamento gratuito para meu celular.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const SERVICES: ServiceItem[] = [
  {
    title: "Troca de Tela Premium",
    description: "Telas originais ou primeira linha com brilho e toque perfeitos. Pronto em 40 minutos.",
    icon: Smartphone
  },
  {
    title: "Troca de Bateria",
    description: "Seu celular descarrega rápido? Baterias com certificação e ciclo de vida longo.",
    icon: Battery
  },
  {
    title: "Reparo de Conectores",
    description: "Celular não carrega ou mal contato? Trocamos o conector de carga na hora.",
    icon: Zap
  },
  {
    title: "Câmeras e Lentes",
    description: "Fotos embaçadas ou vidro quebrado? Trocamos o módulo ou apenas a lente.",
    icon: Camera
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: "Orçamento Grátis",
    description: "Sem compromisso. Analisamos seu aparelho e passamos o valor exato antes de qualquer serviço.",
    icon: ShieldCheck
  },
  {
    title: "Busca e Entrega (Delivery)",
    description: "Não pode vir até nós? Nosso motoboy busca seu aparelho e entrega consertado no mesmo dia.",
    icon: Truck
  },
  {
    title: "Técnicos Certificados",
    description: "Equipe especializada em iPhone, Samsung, Xiaomi e Motorola com anos de experiência.",
    icon: Wifi // Representing connectivity/tech
  },
  {
    title: "Garantia de 90 Dias",
    description: "Segurança total. Todos os nossos serviços acompanham garantia legal e suporte pós-venda.",
    icon: Clock
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ricardo Alves",
    device: "iPhone 13 Pro",
    rating: 5,
    text: "Impressionante a velocidade. O motoboy buscou de manhã e devolveu meu iPhone com a tela nova antes do almoço. Recomendo demais!"
  },
  {
    name: "Ana Clara",
    device: "Samsung S22",
    rating: 5,
    text: "Preço justo e atendimento transparente. Me explicaram tudo e não tentaram empurrar serviços desnecessários. O celular ficou novo."
  },
  {
    name: "Felipe Souza",
    device: "Xiaomi Note 11",
    rating: 5,
    text: "Troquei a bateria e o conector. Serviço impecável. O atendimento pelo WhatsApp foi super rápido."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Quanto tempo demora o conserto?",
    answer: "A maioria dos serviços, como troca de tela e bateria, é realizada em até 40 minutos em nossa loja. Para delivery, entregamos no mesmo dia."
  },
  {
    question: "Perco meus dados durante o reparo?",
    answer: "Não! 99% dos reparos de hardware não afetam seus dados. De qualquer forma, sempre recomendamos o backup por segurança."
  },
  {
    question: "Vocês usam peças originais?",
    answer: "Trabalhamos com peças originais retiradas e peças de primeira linha Premium, com a mesma qualidade de imagem e sensibilidade ao toque."
  },
  {
    question: "Como funciona a Busca e Entrega?",
    answer: "Você solicita pelo WhatsApp, agendamos o horário e nosso portador credenciado busca seu aparelho. O pagamento é feito apenas na devolução."
  }
];