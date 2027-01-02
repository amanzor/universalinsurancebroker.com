import type { Bilingual } from "@/lib/i18n";

/*
 * Florida insurance guides (/guides/<slug>, /es/guides/<slug>).
 *
 * These are general information, written to be accurate as of REVIEWED_ON.
 * Florida law and federal Marketplace rules change: re-check each guide's
 * figures with a licensed agent before editing, and update REVIEWED_ON.
 * Avoid yearly-changing numbers (rates, subsidy amounts) in the copy.
 */

export const REVIEWED_ON: Bilingual<string> = { en: "November 2026", es: "noviembre de 2026" };
/** ISO date of the last review, for structured data. */
export const REVIEWED_ISO = "2026-11-25";

export type GuideTable = { head: string[]; rows: string[][] };
export type GuideSection = { h: string; p: string[]; list?: string[]; table?: GuideTable; link?: { href: string; label: string } };
export type GuideFaq = { q: string; a: string };
export type GuideCopy = {
  title: string;
  /** Meta description and card summary (~150 characters). */
  description: string;
  intro: string;
  takeaways: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
  /** Label for the link to the related service page. */
  relatedLabel: string;
};

export type Guide = {
  slug: string;
  /** Related service page (English path). */
  related: string;
  copy: Bilingual<GuideCopy>;
  /** Set when this guide was re-reviewed after REVIEWED_ON; overrides it for this guide only. */
  reviewed?: { on: Bilingual<string>; iso: string };
};

/** When a guide was last reviewed: its own date if set, else the shared one. */
export const guideReviewed = (g: Guide) => g.reviewed ?? { on: REVIEWED_ON, iso: REVIEWED_ISO };

export const GUIDES: Guide[] = [
  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-car-insurance-requirements",
    related: "/auto-insurance",
    // Re-checked for 2027: PIP repeal bills SB 522 / HB 769 (2026) died in committee; FLHSMV minimums unchanged.
    reviewed: { on: { en: "January 2027", es: "enero de 2027" }, iso: "2027-01-01" },
    copy: {
      en: {
        title: "Florida Car Insurance Requirements (2027): Minimum Coverage Explained",
        description:
          "Florida's minimum car insurance is $10,000 PIP and $10,000 property damage. What it covers, what leases and lenders require, and SR-22/FR-44 rules.",
        intro:
          "Florida requires every registered car to carry at least $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL). Because Florida is a no-fault state, its rules work differently from most of the country. Here's what you're required to carry, what that coverage actually pays for, and where the gaps are.",
        takeaways: [
          "Every Florida-registered vehicle with four or more wheels needs at least $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL).",
          "Bodily Injury Liability isn't required to register most cars, but without it your own savings are exposed if you injure someone.",
          "Letting your insurance lapse can get your license and registration suspended for up to three years, even if the car is parked.",
          "After certain violations the state requires an SR-22, and after a DUI an FR-44 with much higher limits.",
        ],
        sections: [
          {
            h: "Florida minimum car insurance at a glance",
            p: ["What the state requires on a private passenger car, and what's up to you or your lender:"],
            table: {
              head: ["Coverage", "Required in Florida?", "Minimum"],
              rows: [
                ["Personal Injury Protection (PIP)", "Yes, to register the car", "$10,000"],
                ["Property Damage Liability (PDL)", "Yes, to register the car", "$10,000"],
                ["Bodily Injury Liability (BIL)", "Only if the state orders an SR-22 or FR-44 (or for a taxi)", "SR-22: $10,000 / $20,000; FR-44: $100,000 / $300,000"],
                ["Uninsured Motorist (UM)", "Comes with a policy that has Bodily Injury Liability unless you reject it in writing", "Not set by the state"],
                ["Collision and Comprehensive", "Not by the state; lenders and leasing companies usually require them", "Set by your lender"],
              ],
            },
          },
          {
            h: "The minimum coverage Florida requires",
            p: [
              "To register a car in Florida you must carry two coverages from an insurer licensed in Florida, and you have to keep them for as long as the vehicle is registered, even if you aren't driving it or it doesn't run:",
            ],
            list: [
              "$10,000 of Personal Injury Protection (PIP), which pays for your own injuries no matter who caused the accident.",
              "$10,000 of Property Damage Liability (PDL), which pays for damage you cause to someone else's car or property.",
            ],
          },
          {
            h: "What PIP covers, and what it doesn't",
            p: [
              "PIP generally pays 80% of reasonable medical expenses and 60% of lost income from an accident, up to your $10,000 limit, plus a $5,000 death benefit. To use it, you need to get initial medical care within 14 days of the accident. The full $10,000 for medical care is available only when a qualified provider determines you had an emergency medical condition; otherwise medical benefits are limited to $2,500.",
              "PIP does not pay for injuries you cause to other people, and it does not repair your car. Those need other coverages.",
            ],
          },
          {
            h: "Why the minimum usually isn't enough",
            p: [
              "$10,000 of property damage coverage doesn't go far when many cars on the road cost several times that. And because Bodily Injury Liability isn't required, a serious accident where you're at fault could leave you personally responsible for someone else's medical bills. Florida also has one of the highest rates of uninsured drivers in the country.",
              "That's why most drivers we work with add some or all of the following:",
            ],
            list: [
              "Bodily Injury Liability, to protect your savings if you injure someone.",
              "Uninsured/Underinsured Motorist coverage, for your injuries when the other driver has little or no insurance.",
              "Collision and Comprehensive, which lenders and leasing companies require. Comprehensive is also what covers flood and storm damage to your car.",
              "Rental reimbursement and roadside assistance, if you depend on your car to get to work.",
            ],
          },
          {
            h: "What happens if your insurance lapses",
            p: [
              "Insurers report cancellations to the state. If your registered vehicle goes without the required coverage, the Florida Department of Highway Safety and Motor Vehicles can suspend your driver's license and registration for up to three years, and getting them back means paying a reinstatement fee of up to $500 that increases with repeat suspensions. If you sell a car or stop driving it, turn in the license plate before you cancel the insurance.",
            ],
          },
          {
            h: "New to Florida, or moving away",
            p: [
              "If you move to Florida, or you're a non-resident who starts working in Florida or enrolls children in a Florida public school, your car needs a Florida registration, a Florida license plate and a Florida insurance policy. The state gives you 10 days after you start the job or enroll your children to get the registration and plate. Your agent can move your current coverage to a Florida policy.",
              "If you're leaving Florida, don't cancel your Florida insurance until the car is registered in your new state, or until you've turned in your Florida plate at a driver license office or tax collector's office.",
            ],
          },
          {
            h: "Proof of insurance in the car",
            p: [
              "Florida law requires you to have proof of your PIP and property damage coverage with you whenever you drive. A paper ID card, your policy or binder, or an electronic ID card on your phone all count. Showing an officer your insurance on your phone doesn't give them permission to look at anything else on it.",
            ],
          },
          {
            h: "Insurance requirements for a leased or financed car",
            p: [
              "The state minimum is the same for a car you lease or finance, but your contract almost always asks for more: Collision and Comprehensive, a maximum deductible, the lender or leasing company listed on your policy, and often Bodily Injury Liability limits above anything the state requires. If coverage lapses, the lender can buy insurance for the car and charge you for it.",
            ],
            link: { href: "/guides/florida-financed-car-insurance", label: "Insurance requirements for a financed car in Florida" },
          },
          {
            h: "SR-22 and FR-44 certificates",
            p: [
              "After certain violations, such as some license suspensions or an accident without insurance, the state can require an SR-22: a certificate your insurer files to prove you carry Bodily Injury Liability of at least $10,000 per person and $20,000 per accident, plus $10,000 of property damage.",
              "After a DUI conviction, Florida requires an FR-44 instead, with much higher minimums: $100,000 per person and $300,000 per accident for bodily injury, and $50,000 for property damage. Both are generally required for three years, and if the policy lapses your insurer notifies the state. Not every insurer files these certificates; we work with carriers that do.",
            ],
          },
        ],
        faq: [
          {
            q: "Is Florida a no-fault state?",
            a: "Yes. Your own Personal Injury Protection (PIP) pays for your injuries after an accident, up to its limits, regardless of who was at fault. Fault still matters for property damage and for injuries beyond what PIP covers.",
          },
          {
            q: "Do I need Bodily Injury Liability in Florida?",
            a: "It isn't required to register most vehicles, but it is required if the state orders an SR-22 or FR-44, and we strongly recommend it. Without it, you can be held personally responsible for injuries you cause.",
          },
          {
            q: "How long do I have to keep an SR-22 or FR-44?",
            a: "Generally three years, but check the notice you received from the state for your exact requirement. The certificate has to stay active for the whole period.",
          },
          {
            q: "Does my Florida policy cover me when I drive in another state?",
            a: "Most Florida auto policies cover you anywhere in the United States and Canada, and many automatically meet another state's minimum limits while you're there. Check your policy or ask us to confirm.",
          },
          {
            q: "Does Florida require car insurance?",
            a: "Yes. Every vehicle registered in Florida with four or more wheels must carry at least $10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL), and keep it for as long as the vehicle is registered.",
          },
          {
            q: "What is the minimum car insurance in Florida?",
            a: "$10,000 of Personal Injury Protection (PIP) and $10,000 of Property Damage Liability (PDL). That's often called 10/10 coverage. It's the least you need to register a car, but it doesn't cover injuries you cause to other people or damage to your own car.",
          },
          {
            q: "Do I need insurance on a car I'm not driving?",
            a: "Yes, as long as it's registered in Florida, even if it's parked or doesn't run. If you want to stop paying for insurance, turn in the license plate first; canceling the insurance while the car is still registered can lead to a license and registration suspension.",
          },
          {
            q: "How long do I have to get Florida car insurance after moving here?",
            a: "If you take a job in Florida or enroll your children in a Florida public school, you need a Florida registration, plate and insurance policy within 10 days. Ask your agent to move your coverage to a Florida policy before you register.",
          },
          {
            q: "Can I show proof of insurance on my phone in Florida?",
            a: "Yes. Florida accepts an electronic insurance ID card as proof of coverage, as well as a paper card, your policy or a binder.",
          },
          {
            q: "What insurance do I need on a leased or financed car in Florida?",
            a: "The state minimum is the same, but your lender or leasing company will almost always require Collision and Comprehensive as well, often with a maximum deductible, and many leases also require Bodily Injury Liability limits above the minimum. Your contract lists the exact requirements.",
          },
        ],
        relatedLabel: "Get a Florida auto insurance quote",
      },
      es: {
        title: "Requisitos del Seguro de Auto en Florida (2027): Cobertura Mínima Explicada",
        description:
          "El seguro de auto mínimo en Florida es $10,000 de PIP y $10,000 de daños a la propiedad. Qué cubre, qué exigen el banco y el leasing, y SR-22/FR-44.",
        intro:
          "Florida exige que todo auto registrado tenga al menos $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL). Como Florida es un estado sin culpa (no-fault), sus reglas de seguro de auto funcionan de forma diferente a las de la mayor parte del país. Aquí le explicamos qué está obligado a tener, qué paga realmente esa cobertura y dónde quedan los vacíos.",
        takeaways: [
          "Todo vehículo de cuatro ruedas o más registrado en Florida necesita al menos $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL).",
          "La Responsabilidad por Lesiones Corporales no es obligatoria para registrar la mayoría de los autos, pero sin ella sus ahorros quedan expuestos si lesiona a alguien.",
          "Dejar que su seguro se venza puede llevar a la suspensión de su licencia y su registro hasta por tres años, aunque el auto esté estacionado.",
          "Después de ciertas infracciones el estado exige un SR-22, y después de un DUI un FR-44 con límites mucho más altos.",
        ],
        sections: [
          {
            h: "El seguro de auto mínimo en Florida, de un vistazo",
            p: ["Lo que exige el estado para un auto de pasajeros, y lo que depende de usted o de su banco:"],
            table: {
              head: ["Cobertura", "¿Obligatoria en Florida?", "Mínimo"],
              rows: [
                ["Protección contra Lesiones Personales (PIP)", "Sí, para registrar el auto", "$10,000"],
                ["Responsabilidad por Daños a la Propiedad (PDL)", "Sí, para registrar el auto", "$10,000"],
                ["Responsabilidad por Lesiones Corporales (BIL)", "Solo si el estado le exige un SR-22 o FR-44 (o para un taxi)", "SR-22: $10,000 / $20,000; FR-44: $100,000 / $300,000"],
                ["Conductor sin Seguro (UM)", "Viene incluida en una póliza con Responsabilidad por Lesiones Corporales, a menos que la rechace por escrito", "El estado no fija un mínimo"],
                ["Colisión y Cobertura Integral", "No las exige el estado; los bancos y las compañías de leasing normalmente sí", "Las fija su banco"],
              ],
            },
          },
          {
            h: "La cobertura mínima que exige Florida",
            p: [
              "Para registrar un auto en Florida debe tener dos coberturas de una aseguradora con licencia en Florida, y debe mantenerlas mientras el vehículo esté registrado, aunque no lo esté manejando o no funcione:",
            ],
            list: [
              "$10,000 de Protección contra Lesiones Personales (PIP), que paga sus propias lesiones sin importar quién causó el accidente.",
              "$10,000 de Responsabilidad por Daños a la Propiedad (PDL), que paga los daños que usted cause al auto o la propiedad de otra persona.",
            ],
          },
          {
            h: "Qué cubre el PIP y qué no",
            p: [
              "El PIP generalmente paga el 80% de los gastos médicos razonables y el 60% de los ingresos perdidos por un accidente, hasta su límite de $10,000, más un beneficio por muerte de $5,000. Para usarlo, debe recibir atención médica inicial dentro de los 14 días posteriores al accidente. Los $10,000 completos para gastos médicos solo están disponibles cuando un proveedor calificado determina que usted tuvo una condición médica de emergencia; de lo contrario, los beneficios médicos se limitan a $2,500.",
              "El PIP no paga las lesiones que usted cause a otras personas ni repara su auto. Para eso se necesitan otras coberturas.",
            ],
          },
          {
            h: "Por qué el mínimo normalmente no es suficiente",
            p: [
              "$10,000 de cobertura por daños a la propiedad no alcanzan cuando muchos autos en la calle cuestan varias veces esa cantidad. Y como la Responsabilidad por Lesiones Corporales no es obligatoria, un accidente grave en el que usted tenga la culpa podría dejarlo personalmente responsable de las cuentas médicas de otra persona. Florida además tiene una de las tasas más altas de conductores sin seguro del país.",
              "Por eso la mayoría de los conductores con los que trabajamos añaden algunas o todas estas coberturas:",
            ],
            list: [
              "Responsabilidad por Lesiones Corporales, para proteger sus ahorros si lesiona a alguien.",
              "Conductor sin Seguro o con Seguro Insuficiente, para sus lesiones cuando el otro conductor tiene poco o ningún seguro.",
              "Colisión y Cobertura Integral (Comprehensive), que exigen los prestamistas y las compañías de leasing. La cobertura integral también es la que cubre los daños por inundación y tormentas a su auto.",
              "Reembolso de auto de alquiler y asistencia en carretera, si depende de su auto para ir al trabajo.",
            ],
          },
          {
            h: "Qué pasa si su seguro se vence",
            p: [
              "Las aseguradoras reportan las cancelaciones al estado. Si su vehículo registrado se queda sin la cobertura obligatoria, el Departamento de Seguridad en las Carreteras y Vehículos Motorizados de Florida puede suspender su licencia de conducir y su registro hasta por tres años, y recuperarlos implica pagar una tarifa de reinstalación de hasta $500 que aumenta con cada suspensión. Si vende un auto o deja de manejarlo, entregue la placa antes de cancelar el seguro.",
            ],
          },
          {
            h: "Si es nuevo en Florida o se muda a otro estado",
            p: [
              "Si se muda a Florida, o si no es residente pero empieza a trabajar en Florida o inscribe a sus hijos en una escuela pública de Florida, su auto necesita registro de Florida, placa de Florida y una póliza de seguro de Florida. El estado le da 10 días desde que empieza el trabajo o inscribe a sus hijos para obtener el registro y la placa. Su agente puede pasar su cobertura actual a una póliza de Florida.",
              "Si se va de Florida, no cancele su seguro de Florida hasta que el auto esté registrado en su nuevo estado, o hasta que haya entregado la placa de Florida en una oficina de licencias de conducir o del recaudador de impuestos (tax collector).",
            ],
          },
          {
            h: "Prueba de seguro en el auto",
            p: [
              "La ley de Florida exige que lleve consigo una prueba de su cobertura de PIP y daños a la propiedad siempre que maneje. Sirven la tarjeta de seguro en papel, su póliza o binder, o una tarjeta de seguro electrónica en su teléfono. Mostrarle a un oficial su seguro en el teléfono no le da permiso para revisar nada más en él.",
            ],
          },
          {
            h: "Requisitos de seguro para un auto arrendado (lease) o financiado",
            p: [
              "El mínimo del estado es el mismo para un auto arrendado o financiado, pero su contrato casi siempre pide más: Choque (Collision) y Amplia (Comprehensive), un deducible máximo, el banco o la compañía de leasing incluidos en su póliza, y muchas veces límites de Responsabilidad por Lesiones Corporales más altos que cualquier mínimo del estado. Si la cobertura se vence, el banco puede comprar un seguro para el auto y cobrárselo a usted.",
            ],
            link: { href: "/guides/florida-financed-car-insurance", label: "Requisitos de seguro para un auto financiado en Florida" },
          },
          {
            h: "Certificados SR-22 y FR-44",
            p: [
              "Después de ciertas infracciones, como algunas suspensiones de licencia o un accidente sin seguro, el estado puede exigir un SR-22: un certificado que su aseguradora presenta para demostrar que usted tiene Responsabilidad por Lesiones Corporales de al menos $10,000 por persona y $20,000 por accidente, más $10,000 por daños a la propiedad.",
              "Después de una condena por DUI, Florida exige en su lugar un FR-44, con mínimos mucho más altos: $100,000 por persona y $300,000 por accidente por lesiones corporales, y $50,000 por daños a la propiedad. Ambos generalmente se exigen por tres años, y si la póliza se vence la aseguradora lo notifica al estado. No todas las aseguradoras presentan estos certificados; trabajamos con las que sí lo hacen.",
            ],
          },
        ],
        faq: [
          {
            q: "¿Florida es un estado sin culpa (no-fault)?",
            a: "Sí. Su propia Protección contra Lesiones Personales (PIP) paga sus lesiones después de un accidente, hasta sus límites, sin importar quién tuvo la culpa. La culpa sigue importando para los daños a la propiedad y para las lesiones que superan lo que cubre el PIP.",
          },
          {
            q: "¿Necesito Responsabilidad por Lesiones Corporales en Florida?",
            a: "No es obligatoria para registrar la mayoría de los vehículos, pero sí lo es si el estado le exige un SR-22 o FR-44, y se la recomendamos mucho. Sin ella, usted puede ser personalmente responsable de las lesiones que cause.",
          },
          {
            q: "¿Por cuánto tiempo debo mantener un SR-22 o FR-44?",
            a: "Generalmente tres años, pero revise el aviso que recibió del estado para conocer su requisito exacto. El certificado debe estar activo durante todo el período.",
          },
          {
            q: "¿Mi póliza de Florida me cubre cuando manejo en otro estado?",
            a: "La mayoría de las pólizas de auto de Florida le cubren en cualquier parte de Estados Unidos y Canadá, y muchas cumplen automáticamente los límites mínimos de otro estado mientras está allí. Revise su póliza o pídanos que lo confirmemos.",
          },
          {
            q: "¿Es obligatorio el seguro de auto en Florida?",
            a: "Sí. Todo vehículo de cuatro ruedas o más registrado en Florida debe tener al menos $10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), y mantenerlos mientras el vehículo esté registrado.",
          },
          {
            q: "¿Cuál es el seguro de auto mínimo en Florida?",
            a: "$10,000 de Protección contra Lesiones Personales (PIP) y $10,000 de Responsabilidad por Daños a la Propiedad (PDL), lo que a menudo se llama cobertura 10/10. Es lo mínimo para registrar un auto, pero no cubre las lesiones que usted le cause a otras personas ni los daños a su propio auto.",
          },
          {
            q: "¿Necesito seguro en un auto que no estoy manejando?",
            a: "Sí, mientras esté registrado en Florida, aunque esté estacionado o no funcione. Si quiere dejar de pagar el seguro, entregue primero la placa; cancelar el seguro con el auto todavía registrado puede llevar a la suspensión de su licencia y su registro.",
          },
          {
            q: "¿Cuánto tiempo tengo para sacar seguro de Florida después de mudarme?",
            a: "Si consigue trabajo en Florida o inscribe a sus hijos en una escuela pública de Florida, necesita registro, placa y póliza de seguro de Florida dentro de 10 días. Pídale a su agente que pase su cobertura a una póliza de Florida antes de registrar el auto.",
          },
          {
            q: "¿Puedo mostrar la prueba de seguro en mi teléfono en Florida?",
            a: "Sí. Florida acepta una tarjeta de seguro electrónica como prueba de cobertura, además de la tarjeta en papel, su póliza o un binder.",
          },
          {
            q: "¿Qué seguro necesito para un auto financiado o arrendado (lease) en Florida?",
            a: "El mínimo del estado es el mismo, pero el banco o la compañía de arrendamiento casi siempre exige además cobertura de Choque (Collision) y Amplia (Comprehensive), muchas veces con un deducible máximo, y muchos contratos de arrendamiento piden límites de Responsabilidad por Lesiones Corporales más altos que el mínimo. Su contrato indica los requisitos exactos.",
          },
        ],
        relatedLabel: "Cotice su seguro de auto en Florida",
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-hurricane-deductibles",
    related: "/home-insurance",
    copy: {
      en: {
        title: "Florida Hurricane Deductible: How It Works and What You'll Pay",
        description:
          "How Florida hurricane deductibles work: how they're calculated, when they apply, the once-per-season rule and how to choose the right one.",
        intro:
          "Almost every Florida homeowners and condo policy has two deductibles: a regular one for most claims and a separate hurricane deductible that is usually much larger. Knowing how yours works before storm season can save you a costly surprise.",
        takeaways: [
          "The hurricane deductible is usually a percentage of your dwelling coverage, not a flat dollar amount.",
          "It applies from the moment a hurricane watch or warning is issued for any part of Florida until 72 hours after the last one ends.",
          "In Florida it applies once per calendar year with the same insurer, not once per storm.",
          "It doesn't cover flooding. Flood is a separate policy with its own deductible.",
        ],
        sections: [
          {
            h: "What a hurricane deductible is",
            p: [
              "Your policy's regular deductible, often called the all-other-perils deductible, applies to things like fire, theft or a burst pipe. Damage caused by a hurricane uses a separate hurricane deductible instead. For most Florida homes it's a percentage of your dwelling coverage (Coverage A), so it grows as your home's insured value grows.",
            ],
          },
          {
            h: "How much it can be",
            p: [
              "Florida insurers are required to offer hurricane deductible options of $500, 2%, 5% and 10% of dwelling coverage, although which options are available can depend on the home and the carrier. The percentage makes a big difference:",
            ],
            list: [
              "A home insured for $350,000 with a 2% hurricane deductible: you pay the first $7,000 of hurricane damage.",
              "The same home with a 5% hurricane deductible: you pay the first $17,500.",
              "With a 10% hurricane deductible: you pay the first $35,000.",
            ],
          },
          {
            h: "When it applies",
            p: [
              "Under Florida law, the hurricane deductible applies to hurricane losses during a specific window: it starts when the National Hurricane Center issues a hurricane watch or warning for any part of Florida, and it ends 72 hours after the last hurricane watch or warning for the state is lifted. Damage from a storm that never brings a hurricane watch or warning, such as many tropical storms, is handled under your regular deductible.",
            ],
          },
          {
            h: "Once per season, not once per storm",
            p: [
              "Florida applies the hurricane deductible once per calendar year when you stay with the same insurer. If a second hurricane damages your home in the same year, you pay whichever is greater: the part of your hurricane deductible you haven't used yet, or your regular deductible. You don't start over with a full hurricane deductible for every storm.",
            ],
          },
          {
            h: "How to choose the right deductible",
            p: [
              "A higher hurricane deductible lowers your premium, but you need to be able to pay it after a storm, at the same time as other costs like temporary housing. A good rule of thumb is to choose a deductible you could cover from savings. Your mortgage lender may also limit how high it can be.",
              "Other ways to lower your premium without raising your risk:",
            ],
            list: [
              "A wind mitigation inspection. Florida insurers must offer discounts for features like impact windows, shutters, roof shape and stronger roof-to-wall connections, and the report is generally valid for five years.",
              "A newer roof, which many carriers price significantly better.",
              "Comparing carriers. Rates and deductible options vary a lot between companies, which is where an independent broker helps.",
            ],
          },
          {
            h: "What the hurricane deductible doesn't cover",
            p: [
              "Flooding, including storm surge, is excluded from homeowners policies and needs a separate flood policy with its own deductible. And in some coastal areas, a homeowners policy may exclude wind entirely, with wind coverage written separately, sometimes through Citizens Property Insurance. Check your declarations page so you know exactly what you have.",
            ],
          },
        ],
        faq: [
          {
            q: "Does the hurricane deductible apply to tropical storms?",
            a: "Only if the damage happens during a hurricane watch or warning period for Florida. Damage from a tropical storm with no hurricane watch or warning in effect is handled under your regular deductible.",
          },
          {
            q: "If two hurricanes hit in the same year, do I pay two hurricane deductibles?",
            a: "No, as long as you're with the same insurer. For the second storm you pay the greater of what's left of your hurricane deductible or your regular deductible.",
          },
          {
            q: "Can I change my hurricane deductible?",
            a: "Usually at renewal, and the options depend on your carrier and your home. Ask us to show you the premium for each option side by side.",
          },
          {
            q: "Does the hurricane deductible apply to flood damage?",
            a: "No. Flood damage, including storm surge, isn't covered by homeowners insurance at all. It needs a separate flood policy, which has its own deductible.",
          },
        ],
        relatedLabel: "Compare Florida home insurance",
      },
      es: {
        title: "Deducible por Huracán en Florida: Cómo Funciona y Cuánto Pagará",
        description:
          "Cómo funcionan los deducibles por huracán en Florida: cómo se calculan, cuándo aplican, la regla de una vez por temporada y cómo elegir el adecuado.",
        intro:
          "Casi todas las pólizas de propietario y de condominio en Florida tienen dos deducibles: uno regular para la mayoría de los reclamos y un deducible por huracán aparte que suele ser mucho más alto. Saber cómo funciona el suyo antes de la temporada de tormentas puede ahorrarle una sorpresa costosa.",
        takeaways: [
          "El deducible por huracán normalmente es un porcentaje de la cobertura de su vivienda, no una cantidad fija.",
          "Aplica desde el momento en que se emite una vigilancia o advertencia de huracán para cualquier parte de Florida hasta 72 horas después de que termine la última.",
          "En Florida aplica una vez por año calendario con la misma aseguradora, no una vez por tormenta.",
          "No cubre inundaciones. La inundación es una póliza aparte con su propio deducible.",
        ],
        sections: [
          {
            h: "Qué es un deducible por huracán",
            p: [
              "El deducible regular de su póliza, a menudo llamado deducible de todos los demás riesgos, aplica a cosas como incendio, robo o una tubería rota. Los daños causados por un huracán usan en su lugar un deducible por huracán aparte. En la mayoría de las casas de Florida es un porcentaje de la cobertura de la vivienda (Cobertura A), así que aumenta a medida que aumenta el valor asegurado de su casa.",
            ],
          },
          {
            h: "De cuánto puede ser",
            p: [
              "Las aseguradoras de Florida están obligadas a ofrecer opciones de deducible por huracán de $500, 2%, 5% y 10% de la cobertura de la vivienda, aunque las opciones disponibles pueden depender de la casa y de la aseguradora. El porcentaje hace una gran diferencia:",
            ],
            list: [
              "Una casa asegurada por $350,000 con un deducible por huracán del 2%: usted paga los primeros $7,000 de daños por huracán.",
              "La misma casa con un deducible por huracán del 5%: usted paga los primeros $17,500.",
              "Con un deducible por huracán del 10%: usted paga los primeros $35,000.",
            ],
          },
          {
            h: "Cuándo aplica",
            p: [
              "Según la ley de Florida, el deducible por huracán aplica a las pérdidas por huracán durante un período específico: empieza cuando el Centro Nacional de Huracanes emite una vigilancia o advertencia de huracán para cualquier parte de Florida y termina 72 horas después de que se levanta la última vigilancia o advertencia de huracán para el estado. Los daños de una tormenta que nunca trae vigilancia ni advertencia de huracán, como muchas tormentas tropicales, se manejan con su deducible regular.",
            ],
          },
          {
            h: "Una vez por temporada, no una vez por tormenta",
            p: [
              "Florida aplica el deducible por huracán una vez por año calendario cuando usted se queda con la misma aseguradora. Si un segundo huracán daña su casa en el mismo año, usted paga la cantidad mayor entre la parte de su deducible por huracán que aún no ha usado y su deducible regular. No vuelve a empezar con un deducible por huracán completo en cada tormenta.",
            ],
          },
          {
            h: "Cómo elegir el deducible adecuado",
            p: [
              "Un deducible por huracán más alto reduce su prima, pero debe poder pagarlo después de una tormenta, al mismo tiempo que otros gastos como una vivienda temporal. Una buena regla es elegir un deducible que podría cubrir con sus ahorros. Su prestamista hipotecario también puede limitar qué tan alto puede ser.",
              "Otras formas de bajar su prima sin aumentar su riesgo:",
            ],
            list: [
              "Una inspección de mitigación de viento. Las aseguradoras de Florida deben ofrecer descuentos por características como ventanas de impacto, persianas contra huracanes, la forma del techo y conexiones más fuertes entre el techo y las paredes, y el informe generalmente es válido por cinco años.",
              "Un techo más nuevo, que muchas aseguradoras cotizan bastante mejor.",
              "Comparar aseguradoras. Las tarifas y las opciones de deducible varían mucho entre compañías, y ahí es donde ayuda un corredor independiente.",
            ],
          },
          {
            h: "Lo que no cubre el deducible por huracán",
            p: [
              "Las inundaciones, incluida la marejada ciclónica, están excluidas de las pólizas de propietario y necesitan una póliza de inundación aparte con su propio deducible. Y en algunas zonas costeras, una póliza de propietario puede excluir el viento por completo, y la cobertura de viento se emite por separado, a veces a través de Citizens Property Insurance. Revise su página de declaraciones para saber exactamente qué tiene.",
            ],
          },
        ],
        faq: [
          {
            q: "¿El deducible por huracán aplica a las tormentas tropicales?",
            a: "Solo si el daño ocurre durante un período de vigilancia o advertencia de huracán para Florida. Los daños de una tormenta tropical sin vigilancia ni advertencia de huracán vigente se manejan con su deducible regular.",
          },
          {
            q: "Si dos huracanes llegan el mismo año, ¿pago dos deducibles por huracán?",
            a: "No, siempre que esté con la misma aseguradora. En la segunda tormenta usted paga la cantidad mayor entre lo que queda de su deducible por huracán y su deducible regular.",
          },
          {
            q: "¿Puedo cambiar mi deducible por huracán?",
            a: "Normalmente al renovar, y las opciones dependen de su aseguradora y de su casa. Pídanos que le mostremos la prima de cada opción lado a lado.",
          },
          {
            q: "¿El deducible por huracán aplica a los daños por inundación?",
            a: "No. Los daños por inundación, incluida la marejada ciclónica, no están cubiertos por el seguro de propietario. Necesitan una póliza de inundación aparte, que tiene su propio deducible.",
          },
        ],
        relatedLabel: "Compare seguros de hogar en Florida",
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-flood-insurance",
    related: "/home-insurance",
    copy: {
      en: {
        title: "Do I Need Flood Insurance in Florida?",
        description:
          "Why homeowners insurance doesn't cover flooding, who is required to carry flood insurance in Florida, NFIP vs. private flood, and the 30-day waiting period.",
        intro:
          "Florida is surrounded by water and gets heavy rain and storm surge, yet many homeowners don't realize their regular policy doesn't cover flooding at all. Here's how flood insurance works and how to decide if you need it.",
        takeaways: [
          "Homeowners, condo and renters policies don't cover flood damage, including storm surge.",
          "Flood insurance is required for many homes with a federally backed mortgage in a high-risk flood zone, and Citizens is phasing in a flood requirement for its policyholders.",
          "Floods happen outside high-risk zones too.",
          "National Flood Insurance Program policies generally take 30 days to start, so don't wait for a storm.",
        ],
        sections: [
          {
            h: "Your homeowners policy doesn't cover floods",
            p: [
              "Standard homeowners, condo and renters policies exclude flood damage: rising water from heavy rain, overflowing rivers or canals, and storm surge from a hurricane. Wind-driven rain coming through a damaged roof is generally a homeowners claim; water rising from the ground is a flood claim. Flood coverage is a separate policy.",
            ],
          },
          {
            h: "When flood insurance is required",
            p: [
              "If your home is in a high-risk flood zone (FEMA zones that start with A or V) and you have a mortgage from a federally regulated or insured lender, your lender will require flood insurance.",
              "Citizens Property Insurance Corporation, Florida's state-backed insurer, also requires flood coverage for its policyholders in high-risk flood zones, and it has been phasing in the requirement for its other policyholders by home value, reaching all Citizens policyholders in 2027. If you're with Citizens, ask us where your home falls.",
            ],
          },
          {
            h: "Low-risk zone doesn't mean no risk",
            p: [
              "According to FEMA, a meaningful share of flood insurance claims come from properties outside high-risk flood zones. Recent storms have flooded neighborhoods far from the coast, especially where heavy rain overwhelms drainage. Flood insurance in moderate- and low-risk zones is often much less expensive, which makes it worth pricing even when it isn't required.",
            ],
          },
          {
            h: "NFIP vs. private flood insurance",
            p: [
              "There are two main ways to buy flood insurance in Florida:",
            ],
            list: [
              "The National Flood Insurance Program (NFIP), backed by FEMA, covers homes up to $250,000 for the building and $100,000 for contents. Premiums are based on your individual property's flood risk.",
              "Private flood insurance can offer higher limits, coverage for temporary living expenses and sometimes shorter waiting periods. Mortgage lenders accept private policies that meet federal standards.",
            ],
          },
          {
            h: "Condo owners and renters",
            p: [
              "A condo association's flood policy, if it has one, covers the building. Your unit's interior items and your belongings need your own coverage. Renters can buy contents-only flood coverage for their belongings, which is often very affordable.",
            ],
          },
          {
            h: "Don't wait for a storm",
            p: [
              "NFIP policies generally have a 30-day waiting period before coverage starts. The main exceptions are when flood insurance is required as part of buying or refinancing a home, or after a flood map change. Insurers also stop writing new policies when a storm is approaching, so the best time to buy is well before hurricane season.",
            ],
          },
        ],
        faq: [
          {
            q: "Does homeowners insurance cover flooding from a hurricane?",
            a: "No. Wind damage from a hurricane is covered by your homeowners policy (subject to the hurricane deductible), but rising water and storm surge are flood damage, which needs a separate flood policy.",
          },
          {
            q: "How long does it take for flood insurance to start?",
            a: "NFIP policies generally take effect 30 days after purchase, with exceptions such as buying flood insurance when you close on a home. Some private flood policies have shorter waiting periods.",
          },
          {
            q: "How do I find out my flood zone?",
            a: "You can look up your address on FEMA's Flood Map Service Center, or give us your address and we'll check it for you when we quote.",
          },
          {
            q: "Does flood insurance cover my car?",
            a: "No. Flood damage to a car is covered by the Comprehensive coverage on your auto policy.",
          },
        ],
        relatedLabel: "Get a flood and home insurance quote",
      },
      es: {
        title: "¿Necesito Seguro contra Inundaciones en Florida?",
        description:
          "Por qué el seguro de propietario no cubre inundaciones, quién está obligado a tener seguro contra inundaciones en Florida, NFIP o privado, y el período de espera de 30 días.",
        intro:
          "Florida está rodeada de agua y recibe lluvias intensas y marejadas ciclónicas, pero muchos propietarios no saben que su póliza regular no cubre inundaciones en absoluto. Aquí le explicamos cómo funciona el seguro contra inundaciones y cómo decidir si lo necesita.",
        takeaways: [
          "Las pólizas de propietario, de condominio y de inquilino no cubren daños por inundación, incluida la marejada ciclónica.",
          "El seguro contra inundaciones es obligatorio para muchas casas con hipoteca respaldada por el gobierno federal en zonas de alto riesgo, y Citizens está implementando gradualmente un requisito de inundación para sus asegurados.",
          "Las inundaciones también ocurren fuera de las zonas de alto riesgo.",
          "Las pólizas del Programa Nacional de Seguro contra Inundaciones generalmente tardan 30 días en entrar en vigor, así que no espere a una tormenta.",
        ],
        sections: [
          {
            h: "Su póliza de propietario no cubre inundaciones",
            p: [
              "Las pólizas estándar de propietario, de condominio y de inquilino excluyen los daños por inundación: el agua que sube por lluvias intensas, el desbordamiento de ríos o canales y la marejada ciclónica de un huracán. La lluvia impulsada por el viento que entra por un techo dañado generalmente es un reclamo de la póliza de propietario; el agua que sube desde el suelo es un reclamo de inundación. La cobertura contra inundaciones es una póliza aparte.",
            ],
          },
          {
            h: "Cuándo es obligatorio el seguro contra inundaciones",
            p: [
              "Si su casa está en una zona de alto riesgo de inundación (las zonas de FEMA que empiezan con A o V) y tiene una hipoteca de un prestamista regulado o asegurado por el gobierno federal, su prestamista le exigirá seguro contra inundaciones.",
              "Citizens Property Insurance Corporation, la aseguradora respaldada por el estado de Florida, también exige cobertura contra inundaciones a sus asegurados en zonas de alto riesgo, y ha ido implementando el requisito para sus demás asegurados según el valor de la casa, hasta llegar a todos sus asegurados en 2027. Si está con Citizens, pregúntenos en qué caso está su casa.",
            ],
          },
          {
            h: "Zona de bajo riesgo no significa sin riesgo",
            p: [
              "Según FEMA, una parte importante de los reclamos de seguro contra inundaciones proviene de propiedades fuera de las zonas de alto riesgo. Tormentas recientes han inundado vecindarios lejos de la costa, sobre todo donde las lluvias intensas superan el drenaje. El seguro contra inundaciones en zonas de riesgo moderado y bajo suele costar mucho menos, por lo que vale la pena cotizarlo aunque no sea obligatorio.",
            ],
          },
          {
            h: "NFIP o seguro contra inundaciones privado",
            p: [
              "Hay dos formas principales de comprar seguro contra inundaciones en Florida:",
            ],
            list: [
              "El Programa Nacional de Seguro contra Inundaciones (NFIP), respaldado por FEMA, cubre casas hasta $250,000 para el edificio y $100,000 para el contenido. Las primas se basan en el riesgo de inundación de cada propiedad.",
              "El seguro contra inundaciones privado puede ofrecer límites más altos, cobertura de gastos de vivienda temporal y, a veces, períodos de espera más cortos. Los prestamistas hipotecarios aceptan pólizas privadas que cumplan los estándares federales.",
            ],
          },
          {
            h: "Dueños de condominio e inquilinos",
            p: [
              "La póliza de inundación de la asociación del condominio, si la tiene, cubre el edificio. Los elementos interiores de su unidad y sus pertenencias necesitan su propia cobertura. Los inquilinos pueden comprar cobertura contra inundaciones solo para sus pertenencias, que suele ser muy económica.",
            ],
          },
          {
            h: "No espere a una tormenta",
            p: [
              "Las pólizas del NFIP generalmente tienen un período de espera de 30 días antes de entrar en vigor. Las principales excepciones son cuando el seguro contra inundaciones se exige al comprar o refinanciar una casa, o después de un cambio en los mapas de inundación. Además, las aseguradoras dejan de emitir pólizas nuevas cuando se acerca una tormenta, así que el mejor momento para comprarlo es mucho antes de la temporada de huracanes.",
            ],
          },
        ],
        faq: [
          {
            q: "¿El seguro de propietario cubre las inundaciones por huracán?",
            a: "No. Los daños por viento de un huracán los cubre su póliza de propietario (sujetos al deducible por huracán), pero el agua que sube y la marejada ciclónica son daños por inundación, que necesitan una póliza aparte.",
          },
          {
            q: "¿Cuánto tarda en entrar en vigor el seguro contra inundaciones?",
            a: "Las pólizas del NFIP generalmente entran en vigor 30 días después de la compra, con excepciones como comprar el seguro al cerrar la compra de una casa. Algunas pólizas privadas tienen períodos de espera más cortos.",
          },
          {
            q: "¿Cómo sé en qué zona de inundación estoy?",
            a: "Puede buscar su dirección en el Centro de Servicio de Mapas de Inundación de FEMA, o darnos su dirección y la revisamos por usted al cotizar.",
          },
          {
            q: "¿El seguro contra inundaciones cubre mi auto?",
            a: "No. Los daños por inundación a un auto los cubre la Cobertura Integral (Comprehensive) de su póliza de auto.",
          },
        ],
        relatedLabel: "Cotice seguro de hogar e inundación",
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-condo-insurance",
    related: "/home-insurance",
    copy: {
      en: {
        title: "Condo Insurance in Florida After the New Condo Safety Laws",
        description:
          "What Florida's condo safety laws mean for owners, what the association's policy covers vs. your HO-6, and why loss assessment coverage matters.",
        intro:
          "Since the 2021 condominium collapse in Surfside, Florida has passed new safety laws for condo buildings. They're changing association budgets, and with them what condo owners should look for in their own insurance.",
        takeaways: [
          "Many older condo buildings now need milestone structural inspections and structural reserve studies.",
          "That has raised association fees and led to special assessments in some buildings. Insurance doesn't pay for maintenance or reserves.",
          "The association's master policy covers the building; your HO-6 covers interior items, belongings and liability.",
          "Florida requires HO-6 policies to include at least $2,000 of loss assessment coverage, and many owners should carry more.",
        ],
        sections: [
          {
            h: "What changed after Surfside",
            p: [
              "After the Champlain Towers South collapse in June 2021, Florida passed condo safety laws starting in 2022. The main requirements for condo buildings three stories or taller:",
            ],
            list: [
              "A milestone structural inspection once the building reaches 30 years old (local governments can require it sooner, for example near salt water), and every 10 years after that.",
              "A structural integrity reserve study at least every 10 years, covering items like the roof, structure, fireproofing, plumbing, electrical, windows and waterproofing.",
              "Associations can no longer waive or underfund reserves for the structural items identified in that study.",
            ],
          },
          {
            h: "What it means for your budget",
            p: [
              "In some buildings, catching up on reserves and repairs has meant higher monthly fees or special assessments. It's important to know that insurance generally doesn't pay for these: repairs required by an inspection, deferred maintenance and reserve funding are the association's costs, passed on to owners.",
            ],
          },
          {
            h: "Who insures what",
            p: [
              "The association's master policy covers the building's structure and common elements. Florida law leaves certain items inside your unit out of the master policy, so they're yours to insure, including floor, wall and ceiling coverings, electrical fixtures, appliances, water heaters and water filters, built-in cabinets and countertops, and window treatments.",
              "Your condo policy (HO-6) covers those items, plus your personal belongings, your personal liability and additional living expenses if a covered loss forces you out of your unit. Your association's documents can change the details, so it's worth having us review them when we quote.",
            ],
          },
          {
            h: "Loss assessment coverage",
            p: [
              "When a covered loss to the building or common areas costs more than the master policy pays, for example because of the association's large hurricane deductible, the association can assess every owner for a share. Loss assessment coverage on your HO-6 can help pay your share, up to its limit.",
              "Florida requires every HO-6 policy to include at least $2,000 of loss assessment coverage. In a building with a large master-policy deductible, your share of a single hurricane claim can be far more than that, so many owners choose a higher limit. Some policies limit coverage for assessments that come from the master policy's deductible, so read the details or ask us.",
            ],
          },
          {
            h: "A quick checklist for condo owners",
            p: ["Before your next renewal:"],
            list: [
              "Get a copy of the association's master policy declarations and note its hurricane deductible.",
              "Ask the association about its milestone inspection, reserve study and any planned assessments.",
              "Check that your HO-6 covers the interior items Florida law leaves to unit owners.",
              "Consider raising your loss assessment limit.",
              "If you're on a lower floor, price flood coverage for your unit's contents.",
            ],
          },
        ],
        faq: [
          {
            q: "Does my condo insurance pay for special assessments?",
            a: "Only for assessments caused by a covered loss, such as storm damage to common areas, up to your loss assessment limit. Assessments for inspections, repairs, upgrades or required reserves generally aren't covered.",
          },
          {
            q: "How much loss assessment coverage do I need?",
            a: "Florida requires at least $2,000. A good starting point is to estimate your share of the association's hurricane deductible, which your association can tell you, and choose a limit that covers it.",
          },
          {
            q: "Do I need flood insurance in a condo?",
            a: "The association may insure the building against flood, but your unit's interior items and belongings need your own flood coverage. It matters most on lower floors.",
          },
          {
            q: "Which condo buildings need a milestone inspection?",
            a: "Generally condo buildings three stories or taller once they reach 30 years old, with re-inspections every 10 years. Local governments can require the first inspection sooner, for example for buildings near the coast.",
          },
        ],
        relatedLabel: "Get a Florida condo insurance quote",
      },
      es: {
        title: "Seguro de Condominio en Florida Tras las Nuevas Leyes de Seguridad",
        description:
          "Qué significan las leyes de seguridad de condominios de Florida para los dueños, qué cubre la póliza de la asociación frente a su HO-6 y por qué importa la cobertura de evaluación por pérdidas.",
        intro:
          "Desde el colapso del condominio en Surfside en 2021, Florida ha aprobado nuevas leyes de seguridad para los edificios de condominios. Están cambiando los presupuestos de las asociaciones y, con ellos, lo que los dueños de condominios deben buscar en su propio seguro.",
        takeaways: [
          "Muchos edificios de condominios antiguos ahora necesitan inspecciones estructurales periódicas y estudios de reservas estructurales.",
          "Eso ha subido las cuotas de las asociaciones y ha llevado a derramas especiales en algunos edificios. El seguro no paga mantenimiento ni reservas.",
          "La póliza maestra de la asociación cubre el edificio; su HO-6 cubre los elementos interiores, sus pertenencias y su responsabilidad civil.",
          "Florida exige que las pólizas HO-6 incluyan al menos $2,000 de cobertura de evaluación por pérdidas, y a muchos dueños les conviene tener más.",
        ],
        sections: [
          {
            h: "Qué cambió después de Surfside",
            p: [
              "Después del colapso de Champlain Towers South en junio de 2021, Florida aprobó leyes de seguridad para condominios a partir de 2022. Los principales requisitos para edificios de condominios de tres pisos o más:",
            ],
            list: [
              "Una inspección estructural periódica cuando el edificio cumple 30 años (los gobiernos locales pueden exigirla antes, por ejemplo cerca del agua salada), y cada 10 años después.",
              "Un estudio de reservas de integridad estructural al menos cada 10 años, que incluye elementos como el techo, la estructura, la protección contra incendios, la plomería, el sistema eléctrico, las ventanas y la impermeabilización.",
              "Las asociaciones ya no pueden renunciar a las reservas ni financiarlas por debajo de lo necesario para los elementos estructurales identificados en ese estudio.",
            ],
          },
          {
            h: "Qué significa para su presupuesto",
            p: [
              "En algunos edificios, ponerse al día con las reservas y las reparaciones ha significado cuotas mensuales más altas o derramas especiales. Es importante saber que el seguro generalmente no paga estos costos: las reparaciones exigidas por una inspección, el mantenimiento atrasado y el financiamiento de reservas son costos de la asociación que se trasladan a los dueños.",
            ],
          },
          {
            h: "Quién asegura qué",
            p: [
              "La póliza maestra de la asociación cubre la estructura del edificio y las áreas comunes. La ley de Florida deja fuera de la póliza maestra ciertos elementos dentro de su unidad, así que le corresponde a usted asegurarlos, incluidos los revestimientos de pisos, paredes y techos, los accesorios eléctricos, los electrodomésticos, los calentadores y filtros de agua, los gabinetes y encimeras empotrados y las cortinas o persianas.",
              "Su póliza de condominio (HO-6) cubre esos elementos, más sus pertenencias, su responsabilidad civil y los gastos adicionales de vivienda si una pérdida cubierta le obliga a salir de su unidad. Los documentos de su asociación pueden cambiar los detalles, así que vale la pena que los revisemos al cotizar.",
            ],
          },
          {
            h: "Cobertura de evaluación por pérdidas",
            p: [
              "Cuando una pérdida cubierta en el edificio o en las áreas comunes cuesta más de lo que paga la póliza maestra, por ejemplo por el alto deducible por huracán de la asociación, la asociación puede cobrar una parte a cada dueño. La cobertura de evaluación por pérdidas de su HO-6 puede ayudarle a pagar su parte, hasta su límite.",
              "Florida exige que toda póliza HO-6 incluya al menos $2,000 de cobertura de evaluación por pérdidas. En un edificio con un deducible alto en la póliza maestra, su parte de un solo reclamo por huracán puede ser mucho mayor, por lo que muchos dueños eligen un límite más alto. Algunas pólizas limitan la cobertura de las derramas que provienen del deducible de la póliza maestra, así que lea los detalles o pregúntenos.",
            ],
          },
          {
            h: "Una lista rápida para dueños de condominio",
            p: ["Antes de su próxima renovación:"],
            list: [
              "Pida una copia de las declaraciones de la póliza maestra de la asociación y anote su deducible por huracán.",
              "Pregunte a la asociación sobre su inspección estructural, su estudio de reservas y cualquier derrama prevista.",
              "Confirme que su HO-6 cubre los elementos interiores que la ley de Florida deja a cargo de los dueños.",
              "Considere aumentar su límite de evaluación por pérdidas.",
              "Si vive en un piso bajo, cotice cobertura contra inundaciones para el contenido de su unidad.",
            ],
          },
        ],
        faq: [
          {
            q: "¿Mi seguro de condominio paga las derramas especiales?",
            a: "Solo las derramas causadas por una pérdida cubierta, como daños por tormenta en las áreas comunes, hasta su límite de evaluación por pérdidas. Las derramas por inspecciones, reparaciones, mejoras o reservas obligatorias generalmente no están cubiertas.",
          },
          {
            q: "¿Cuánta cobertura de evaluación por pérdidas necesito?",
            a: "Florida exige al menos $2,000. Un buen punto de partida es calcular su parte del deducible por huracán de la asociación, que la asociación puede indicarle, y elegir un límite que la cubra.",
          },
          {
            q: "¿Necesito seguro contra inundaciones en un condominio?",
            a: "La asociación puede asegurar el edificio contra inundaciones, pero los elementos interiores de su unidad y sus pertenencias necesitan su propia cobertura contra inundaciones. Importa sobre todo en los pisos bajos.",
          },
          {
            q: "¿Qué edificios de condominios necesitan una inspección estructural periódica?",
            a: "Generalmente los edificios de condominios de tres pisos o más cuando cumplen 30 años, con nuevas inspecciones cada 10 años. Los gobiernos locales pueden exigir la primera inspección antes, por ejemplo en edificios cerca de la costa.",
          },
        ],
        relatedLabel: "Cotice su seguro de condominio en Florida",
      },
    },
  },

  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-aca-open-enrollment",
    related: "/health-insurance",
    // Updated after 2027 Open Enrollment closed (Jan 15, 2027). When HealthCare.gov
    // publishes the next window, update the dates here and in src/lib/enrollment.ts.
    reviewed: { on: { en: "January 2027", es: "enero de 2027" }, iso: "2027-01-16" },
    copy: {
      en: {
        title: "Florida ACA Open Enrollment: Dates, Special Enrollment and Free Help",
        description:
          "Florida's 2027 ACA Open Enrollment ended Jan 15. You may still enroll after a qualifying life event. Special enrollment and free help in English and Spanish.",
        intro:
          "Florida uses HealthCare.gov, the federal Health Insurance Marketplace, for Affordable Care Act (ACA) plans. Open Enrollment for 2027 coverage ended on January 15, 2027. If you've had a qualifying life event, such as losing other coverage, you may still be able to enroll now. Here's when you can enroll, what you'll need, and how to get help choosing a plan at no extra cost.",
        takeaways: [
          "Open Enrollment for 2027 coverage ended January 15, 2027. The next Open Enrollment usually starts November 1.",
          "Until then, you can enroll only after a qualifying life event, such as losing other coverage, moving, marriage or a new baby, usually within 60 days of it.",
          "If you qualify, we can check your options and help you apply, in English or Spanish.",
          "Enrolling through a licensed agent doesn't cost you more: the premium is the same.",
        ],
        sections: [
          {
            h: "How the Marketplace works in Florida",
            p: [
              "Marketplace plans are sold by private insurance companies but follow federal rules: they cover a standard set of essential health benefits, and you can't be turned down or charged more because of a pre-existing condition. Plans are grouped into metal levels (Bronze, Silver, Gold and Platinum) based on how costs are split between you and the plan.",
            ],
          },
          {
            h: "When you can enroll",
            p: [
              "Open Enrollment for the coming year starts on November 1. For 2027 coverage it ran through January 15, 2027, as published on HealthCare.gov. To have coverage that starts on January 1, enroll by December 15; if you enroll between December 16 and January 15, coverage starts February 1. The dates have changed in recent years, so check HealthCare.gov each fall.",
              "During Open Enrollment you can also switch plans or update your information. If you already have a Marketplace plan, review it every year: premiums, networks and your financial help can all change.",
            ],
          },
          {
            h: "Special Enrollment Periods",
            p: [
              "Outside Open Enrollment, you can enroll only after a qualifying life event, usually within 60 days of it. Common examples:",
            ],
            list: [
              "Losing other health coverage, such as a job-based plan or Medicaid, or turning 26 and coming off a parent's plan.",
              "Moving to a new area where different plans are available.",
              "Getting married, or having or adopting a child.",
            ],
          },
          {
            h: "Financial help",
            p: [
              "Many Florida families qualify for premium tax credits that lower their monthly payment, and some also qualify for lower out-of-pocket costs on Silver plans. The amount depends on your household's expected income, household size and the federal rules for that year, which have changed recently. We'll calculate your exact amount for the current year before you choose a plan.",
              "If your income changes during the year, report it so your help is adjusted; otherwise you may owe money, or get money back, when you file your taxes.",
            ],
          },
          {
            h: "What to have ready",
            p: ["Enrollment goes faster if you have:"],
            list: [
              "Social Security numbers, or immigration documents, for everyone applying.",
              "An estimate of your household income for the coming year (recent pay stubs or last year's tax return help).",
              "Information about any coverage you have now, including job-based coverage you were offered.",
              "A list of your doctors and prescriptions, so we can check which plans include them.",
            ],
          },
          {
            h: "Free help, in English or Spanish",
            p: [
              "Licensed agents are paid by the insurance companies, so your premium is the same whether you enroll on your own or with us. We compare plans side by side, check that your doctors and prescriptions are covered, and help with the application and any follow-up documents, in English or Spanish.",
            ],
          },
        ],
        faq: [
          {
            q: "Does it cost more to enroll through an insurance agent?",
            a: "No. Marketplace premiums are the same whether you enroll on your own or through a licensed agent. Agents are paid by the insurance companies.",
          },
          {
            q: "Can I still get health insurance after January 15?",
            a: "Only if you have a qualifying life event, such as losing other coverage, moving, getting married or having a baby, and usually within 60 days of it. Otherwise you can enroll in the next Open Enrollment, which usually starts November 1. Call us and we'll check whether you qualify.",
          },
          {
            q: "What if I miss the Open Enrollment deadline?",
            a: "You'll need a qualifying life event, such as losing other coverage or moving, to enroll before the next Open Enrollment. Call us and we'll check whether you qualify.",
          },
          {
            q: "Do I have to re-enroll every year?",
            a: "Many plans renew automatically, but you should still review your coverage every Open Enrollment, because premiums, networks and your financial help can change from year to year.",
          },
          {
            q: "Can you help me in Spanish?",
            a: "Yes. Our whole team is bilingual and can walk you through every step of the application in Spanish.",
          },
        ],
        relatedLabel: "Get free help with Florida health insurance",
      },
      es: {
        title: "Inscripción Abierta del ACA en Florida: Fechas, Inscripción Especial y Ayuda Gratis",
        description:
          "La Inscripción Abierta del ACA 2027 en Florida terminó el 15 de enero. Aún puede inscribirse tras un evento de vida que califique. Ayuda gratis en español.",
        intro:
          "Florida usa HealthCare.gov, el Mercado de Seguros Médicos federal, para los planes de la Ley de Cuidado de Salud Asequible (ACA). La Inscripción Abierta para la cobertura de 2027 terminó el 15 de enero de 2027. Si tuvo un evento de vida que califique, como perder otra cobertura, es posible que todavía pueda inscribirse. Aquí le explicamos cuándo puede inscribirse, qué necesita y cómo obtener ayuda para elegir un plan sin costo adicional.",
        takeaways: [
          "La Inscripción Abierta para la cobertura de 2027 terminó el 15 de enero de 2027. La próxima normalmente empieza el 1 de noviembre.",
          "Hasta entonces, solo puede inscribirse después de un evento de vida que califique, como perder otra cobertura, mudarse, casarse o tener un bebé, normalmente dentro de los 60 días siguientes.",
          "Si califica, revisamos sus opciones y le ayudamos con la solicitud, en español o inglés.",
          "Inscribirse con un agente con licencia no le cuesta más: la prima es la misma.",
        ],
        sections: [
          {
            h: "Cómo funciona el Mercado en Florida",
            p: [
              "Los planes del Mercado los venden compañías de seguros privadas, pero siguen reglas federales: cubren un conjunto estándar de beneficios de salud esenciales, y no se le puede negar la cobertura ni cobrar más por una condición preexistente. Los planes se agrupan en niveles (Bronce, Plata, Oro y Platino) según cómo se reparten los costos entre usted y el plan.",
            ],
          },
          {
            h: "Cuándo puede inscribirse",
            p: [
              "La Inscripción Abierta para el próximo año empieza el 1 de noviembre. Para la cobertura de 2027 duró hasta el 15 de enero de 2027, según HealthCare.gov. Para tener cobertura desde el 1 de enero, inscríbase a más tardar el 15 de diciembre; si se inscribe entre el 16 de diciembre y el 15 de enero, la cobertura empieza el 1 de febrero. Las fechas han cambiado en los últimos años, así que revise HealthCare.gov cada otoño.",
              "Durante la Inscripción Abierta también puede cambiar de plan o actualizar su información. Si ya tiene un plan del Mercado, revíselo cada año: las primas, las redes de médicos y su ayuda financiera pueden cambiar.",
            ],
          },
          {
            h: "Períodos de Inscripción Especial",
            p: [
              "Fuera de la Inscripción Abierta, solo puede inscribirse después de un evento de vida que califique, normalmente dentro de los 60 días siguientes. Ejemplos comunes:",
            ],
            list: [
              "Perder otra cobertura de salud, como un plan del trabajo o Medicaid, o cumplir 26 años y salir del plan de sus padres.",
              "Mudarse a una zona nueva donde hay otros planes disponibles.",
              "Casarse, o tener o adoptar un hijo.",
            ],
          },
          {
            h: "Ayuda financiera",
            p: [
              "Muchas familias de Florida califican para créditos tributarios que reducen su pago mensual, y algunas también califican para costos de bolsillo más bajos en los planes Plata. La cantidad depende de los ingresos esperados de su hogar, el tamaño del hogar y las reglas federales de ese año, que han cambiado recientemente. Calcularemos su cantidad exacta para el año en curso antes de que elija un plan.",
              "Si sus ingresos cambian durante el año, repórtelo para que se ajuste su ayuda; de lo contrario, podría deber dinero o recibir un reembolso al declarar sus impuestos.",
            ],
          },
          {
            h: "Qué tener a mano",
            p: ["La inscripción es más rápida si tiene:"],
            list: [
              "Números de Seguro Social, o documentos de inmigración, de todas las personas que solicitan.",
              "Un cálculo de los ingresos de su hogar para el próximo año (ayudan los talones de pago recientes o la declaración de impuestos del año pasado).",
              "Información sobre cualquier cobertura que tenga ahora, incluida la cobertura que le ofrezca su trabajo.",
              "Una lista de sus médicos y medicamentos, para revisar qué planes los incluyen.",
            ],
          },
          {
            h: "Ayuda gratis, en español o inglés",
            p: [
              "A los agentes con licencia les pagan las compañías de seguros, así que su prima es la misma si se inscribe por su cuenta o con nosotros. Comparamos planes lado a lado, confirmamos que sus médicos y medicamentos estén cubiertos y le ayudamos con la solicitud y cualquier documento posterior, en español o inglés.",
            ],
          },
        ],
        faq: [
          {
            q: "¿Cuesta más inscribirse con un agente de seguros?",
            a: "No. Las primas del Mercado son las mismas si se inscribe por su cuenta o con un agente con licencia. A los agentes les pagan las compañías de seguros.",
          },
          {
            q: "¿Todavía puedo sacar seguro médico después del 15 de enero?",
            a: "Solo si tiene un evento de vida que califique, como perder otra cobertura, mudarse, casarse o tener un bebé, y normalmente dentro de los 60 días siguientes. Si no, puede inscribirse en la próxima Inscripción Abierta, que normalmente empieza el 1 de noviembre. Llámenos y revisamos si califica.",
          },
          {
            q: "¿Qué pasa si no me inscribo antes de la fecha límite?",
            a: "Necesitará un evento de vida que califique, como perder otra cobertura o mudarse, para inscribirse antes de la próxima Inscripción Abierta. Llámenos y revisamos si califica.",
          },
          {
            q: "¿Tengo que volver a inscribirme cada año?",
            a: "Muchos planes se renuevan automáticamente, pero aun así debe revisar su cobertura en cada Inscripción Abierta, porque las primas, las redes y su ayuda financiera pueden cambiar de un año a otro.",
          },
          {
            q: "¿Pueden ayudarme en español?",
            a: "Sí. Todo nuestro equipo es bilingüe y puede guiarle en cada paso de la solicitud en español.",
          },
        ],
        relatedLabel: "Obtenga ayuda gratis con su seguro de salud",
      },
    },
  },
  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-boat-insurance",
    related: "/contact",
    copy: {
      en: {
        title: "Florida Boat Insurance: Coverage, Hurricanes and Quotes",
        description:
          "Boat and personal watercraft insurance in Florida: what it covers, agreed vs. actual cash value, hurricane plans, and why your homeowners policy isn't enough.",
        intro:
          "From the canals of Cape Coral and the Caloosahatchee to Biscayne Bay and the Intracoastal, Florida is built for boating. Here's what a boat insurance policy covers, how hurricane season affects it, and what to look at when you compare quotes.",
        takeaways: [
          "Florida doesn't require insurance on most recreational boats, but lenders and marinas usually do, and one accident can cost far more than the boat is worth.",
          "Agreed value pays a set amount after a total loss; actual cash value subtracts depreciation.",
          "Most Florida boat policies have a separate named-storm deductible and ask for a hurricane plan.",
          "A homeowners policy usually gives a boat little or no coverage, and almost never enough liability.",
        ],
        sections: [
          {
            h: "What boat insurance covers",
            p: ["A boat policy combines protection for the boat itself with protection for you when something goes wrong on the water. Depending on the policy and carrier, coverage can include:"],
            list: [
              "Physical damage to the hull, motor and permanently attached equipment from accidents, theft, fire, storms and vandalism.",
              "Liability if you injure someone or damage another boat, a dock or other property, including your passengers and people being towed.",
              "Uninsured boater coverage, for your injuries when the other boater has no insurance.",
              "Medical payments for you and your passengers.",
              "On-water towing and assistance, fuel spill liability and wreck removal.",
              "Your trailer, fishing gear and other personal property on board.",
            ],
          },
          {
            h: "Agreed value or actual cash value",
            p: [
              "With agreed value coverage, you and the insurer agree on the boat's value when the policy starts, and that's what you're paid if it's a total loss. With actual cash value, the payout is the boat's market value at the time of the loss, after depreciation, which is usually less and is often the only option for older boats.",
              "Agreed value usually costs more but removes the surprise after a loss. We'll show you both when a carrier offers them.",
            ],
          },
          {
            h: "Hurricane season and your boat",
            p: [
              "Most Florida boat policies have a separate named-storm or hurricane deductible, often a percentage of the boat's insured value rather than a flat amount. Many carriers also ask for a written hurricane plan: where the boat will be kept, and whether it will be hauled out, moved or secured when a storm threatens.",
              "Many policies help pay part of the cost of hauling out or moving your boat ahead of a named storm. Read the deductible and the plan requirements before June, not when a storm is already in the forecast.",
            ],
          },
          {
            h: "Why your homeowners policy isn't enough",
            p: [
              "Homeowners policies usually cover small boats only up to a low dollar limit, often exclude theft away from home and damage on the water, and typically leave out liability for larger or faster boats and personal watercraft. If you finance the boat, the lender will also want proof of a separate policy that names it.",
            ],
          },
          {
            h: "What affects your price",
            p: ["Boat insurance rates depend on:"],
            list: [
              "The boat's type, length, age, value and horsepower.",
              "Where and how it's stored: on a lift, in a marina slip, on a trailer or in dry storage.",
              "Where you navigate: inland waters, the Intracoastal, coastal waters or offshore.",
              "Your boating experience and claims history. A boating safety course can earn a discount with many carriers.",
            ],
          },
        ],
        faq: [
          {
            q: "Is boat insurance required in Florida?",
            a: "Florida law doesn't require insurance on most recreational boats, but your lender will if the boat is financed, and most marinas require liability coverage before you can rent a slip. Florida does require motorized boats to be registered, and anyone born on or after January 1, 1988 needs a Boating Safety Education ID Card to operate a boat with 10 horsepower or more.",
          },
          {
            q: "Do you insure jet skis and other personal watercraft?",
            a: "Yes. Personal watercraft can be insured with similar coverages, including liability, physical damage and medical payments. Because they're often ridden by friends and family, it's worth checking who the policy covers as an operator.",
          },
          {
            q: "Does boat insurance cover hurricane damage?",
            a: "Usually yes, subject to a separate named-storm deductible, and some carriers require a hurricane plan or limit coverage if the boat isn't secured as planned. We'll walk you through those terms before you buy.",
          },
          {
            q: "Can I get a boat insurance quote in Lehigh Acres, Cape Coral or Fort Myers?",
            a: "Yes. Our Lehigh Acres office serves Lee County boaters by appointment, and we quote boat and personal watercraft insurance throughout Florida by phone or online. Have the boat's year, make, model, length, engine and value ready.",
          },
        ],
        relatedLabel: "Get a boat insurance quote",
      },
      es: {
        title: "Seguro de Botes en Florida: Coberturas, Huracanes y Cotizaciones",
        description:
          "Seguro de botes y motos acuáticas en Florida: qué cubre, valor acordado vs. valor real, planes para huracanes y por qué su póliza de hogar no es suficiente.",
        intro:
          "Desde los canales de Cape Coral y el río Caloosahatchee hasta la Bahía de Biscayne y el Intracostero, Florida está hecha para navegar. Le explicamos qué cubre una póliza de bote, cómo influye la temporada de huracanes y qué revisar al comparar cotizaciones.",
        takeaways: [
          "Florida no exige seguro para la mayoría de los botes recreativos, pero los bancos y las marinas casi siempre lo piden, y un solo accidente puede costar mucho más de lo que vale el bote.",
          "El valor acordado paga una cantidad fija tras una pérdida total; el valor real en efectivo descuenta la depreciación.",
          "La mayoría de las pólizas de bote en Florida tienen un deducible aparte por tormenta con nombre y piden un plan para huracanes.",
          "Una póliza de hogar normalmente cubre poco o nada de un bote, y casi nunca la responsabilidad civil suficiente.",
        ],
        sections: [
          {
            h: "Qué cubre el seguro de botes",
            p: ["Una póliza de bote combina la protección del bote con la protección para usted cuando algo sale mal en el agua. Según la póliza y la aseguradora, puede incluir:"],
            list: [
              "Daños físicos al casco, al motor y al equipo fijo por accidentes, robo, incendio, tormentas y vandalismo.",
              "Responsabilidad civil si lesiona a alguien o daña otro bote, un muelle u otra propiedad, incluidos sus pasajeros y las personas que remolca.",
              "Cobertura contra navegantes sin seguro, para sus lesiones cuando el otro navegante no tiene seguro.",
              "Gastos médicos para usted y sus pasajeros.",
              "Remolque y asistencia en el agua, responsabilidad por derrames de combustible y remoción de restos.",
              "Su remolque, equipo de pesca y otros artículos personales a bordo.",
            ],
          },
          {
            h: "Valor acordado o valor real en efectivo",
            p: [
              "Con la cobertura de valor acordado, usted y la aseguradora fijan el valor del bote al comenzar la póliza, y eso es lo que recibe si hay pérdida total. Con el valor real en efectivo, el pago es el valor de mercado del bote al momento de la pérdida, después de la depreciación, que normalmente es menor y muchas veces es la única opción para botes más antiguos.",
              "El valor acordado suele costar más, pero evita sorpresas después de una pérdida. Le mostramos ambas opciones cuando la aseguradora las ofrece.",
            ],
          },
          {
            h: "La temporada de huracanes y su bote",
            p: [
              "La mayoría de las pólizas de bote en Florida tienen un deducible aparte por tormenta con nombre o huracán, muchas veces un porcentaje del valor asegurado del bote en lugar de una cantidad fija. Muchas aseguradoras también piden un plan escrito para huracanes: dónde estará el bote y si lo sacarán del agua, lo moverán o lo asegurarán cuando se acerque una tormenta.",
              "Muchas pólizas ayudan a pagar parte del costo de sacar o mover el bote antes de una tormenta con nombre. Revise el deducible y los requisitos del plan antes de junio, no cuando la tormenta ya está en el pronóstico.",
            ],
          },
          {
            h: "Por qué su póliza de hogar no es suficiente",
            p: [
              "Las pólizas de hogar normalmente cubren botes pequeños solo hasta un límite bajo, muchas veces excluyen el robo fuera de la casa y los daños en el agua, y generalmente no incluyen la responsabilidad civil para botes más grandes o rápidos ni para motos acuáticas. Si financia el bote, el banco también le pedirá una póliza aparte que lo incluya.",
            ],
          },
          {
            h: "Qué influye en el precio",
            p: ["El costo del seguro de bote depende de:"],
            list: [
              "El tipo, largo, año, valor y caballos de fuerza del bote.",
              "Dónde y cómo lo guarda: en un elevador, en una marina, en un remolque o en almacenamiento seco.",
              "Dónde navega: aguas interiores, el Intracostero, aguas costeras o mar adentro.",
              "Su experiencia y su historial de reclamos. Con muchas aseguradoras, un curso de seguridad náutica le da un descuento.",
            ],
          },
        ],
        faq: [
          {
            q: "¿Es obligatorio el seguro de botes en Florida?",
            a: "La ley de Florida no exige seguro para la mayoría de los botes recreativos, pero el banco lo pedirá si el bote está financiado, y la mayoría de las marinas exigen responsabilidad civil para rentar un espacio. Florida sí exige registrar los botes con motor, y toda persona nacida a partir del 1 de enero de 1988 necesita la Tarjeta de Educación en Seguridad Náutica para manejar un bote de 10 caballos de fuerza o más.",
          },
          {
            q: "¿Aseguran motos acuáticas (jet skis)?",
            a: "Sí. Las motos acuáticas se pueden asegurar con coberturas similares, como responsabilidad civil, daños físicos y gastos médicos. Como muchas veces las manejan amigos y familiares, conviene revisar a quién cubre la póliza como conductor.",
          },
          {
            q: "¿El seguro de bote cubre daños por huracán?",
            a: "Normalmente sí, con un deducible aparte por tormenta con nombre, y algunas aseguradoras exigen un plan para huracanes o limitan la cobertura si el bote no se asegura como se planeó. Le explicamos esas condiciones antes de que compre.",
          },
          {
            q: "¿Puedo cotizar un seguro de bote en Lehigh Acres, Cape Coral o Fort Myers?",
            a: "Sí. Nuestra oficina de Lehigh Acres atiende a los navegantes del condado de Lee con cita previa, y cotizamos seguros de botes y motos acuáticas en todo Florida por teléfono o en línea. Tenga a mano el año, la marca, el modelo, el largo, el motor y el valor del bote.",
          },
        ],
        relatedLabel: "Cotice su seguro de bote",
      },
    },
  },
  /* ──────────────────────────────────────────────────────────────── */
  {
    slug: "florida-financed-car-insurance",
    related: "/auto-insurance",
    copy: {
      en: {
        title: "Insurance for a Financed Car in Florida: What the Lender Requires",
        description:
          "Financing or leasing a car in Florida? The state minimum isn't enough for the lender. What full coverage means, deductible limits, loss payee, GAP and proof at the dealership.",
        intro:
          "Florida only requires $10,000 of PIP and $10,000 of property damage to register a car, but a bank or leasing company that owns part of your car wants more. Here's what lenders usually require, what happens if you skip it, and how to have proof ready before you go to the dealership.",
        takeaways: [
          "Almost every lender and leasing company requires comprehensive and collision (often called \"full coverage\"), not just the state minimum.",
          "Lenders usually set a maximum deductible and must be listed on your policy as loss payee.",
          "If your coverage lapses, the lender can buy insurance on the car and add it to your loan. It protects only the lender and usually costs much more.",
          "Call your insurer or broker before you go to the dealership, so you can drive away with proof that shows your new car.",
        ],
        sections: [
          {
            h: "What lenders usually require",
            p: ["Your loan or lease contract lists the exact rules, but most include:"],
            list: [
              "Florida's required Personal Injury Protection (PIP) and Property Damage Liability (PDL).",
              "Comprehensive coverage, for theft, fire, storms, flooding and other damage that isn't a crash.",
              "Collision coverage, for damage to your car in an accident.",
              "A maximum deductible for comprehensive and collision. Check the number in your contract before choosing a higher deductible to save money.",
              "The lender listed as loss payee, so an insurance check for a total loss goes toward paying off the loan.",
            ],
          },
          {
            h: "Leased cars usually need more",
            p: [
              "Leasing companies often require Bodily Injury Liability limits well above anything Florida requires, and sometimes list themselves as an additional insured. Your lease agreement lists the exact limits. Look for them before you sign so the quote you get matches what the lease asks for.",
            ],
          },
          {
            h: "What happens if you don't keep the coverage",
            p: [
              "If your insurance lapses or drops comprehensive and collision, most loan contracts let the lender buy coverage on the car and charge you for it. The Consumer Financial Protection Bureau calls this force-placed insurance. It protects only the lender, not you, and it is usually much more expensive than a policy you buy yourself. Some lenders also charge for vendor's single interest (VSI) insurance, which likewise protects the lender's interest in the car, not you.",
              "If you already have your own coverage, send proof to the lender right away so they don't place a duplicate policy.",
            ],
          },
          {
            h: "GAP coverage",
            p: [
              "New cars can be worth less than the loan balance for the first few years. GAP covers some or all of that difference after a total loss. It's sold by dealers, lenders and some insurers, so compare the price and what it covers before you buy, and read the contract for what it excludes.",
            ],
          },
          {
            h: "Getting proof before you drive away",
            p: [
              "The dealership and the tag agency need proof of insurance that shows your new car. Many policies give you a short period to add a newly purchased car, but the deadline depends on your policy, and the dealer still needs proof on the day you take the car. The easiest way is to call your insurer or broker before you go, give them the VIN as soon as you have it, and ask for an updated ID card or binder.",
            ],
          },
        ],
        faq: [
          {
            q: "Is the Florida minimum enough for a financed car?",
            a: "No. Florida's minimum ($10,000 PIP and $10,000 property damage) lets you register the car, but lenders and leasing companies almost always also require comprehensive and collision, a maximum deductible, and that they be listed as loss payee.",
          },
          {
            q: "What does \"full coverage\" mean?",
            a: "It isn't an official term. It usually means the state-required coverages plus comprehensive and collision. Many drivers also add Bodily Injury Liability and Uninsured Motorist coverage, which the minimum doesn't include.",
          },
          {
            q: "Can I lower my payment with a higher deductible?",
            a: "Often, yes, but only up to the maximum deductible your lender allows. A higher deductible also means more out of pocket after a claim.",
          },
          {
            q: "Can you quote insurance for a car I'm about to buy?",
            a: "Yes. Call us with the year, make and model (and the VIN if you have it) and the lender's requirements. We compare carriers and can send proof of insurance to the dealership, in English or Spanish.",
          },
        ],
        relatedLabel: "Get a quote for your financed car",
      },
      es: {
        title: "Seguro para auto financiado en Florida: lo que exige el banco",
        description:
          "¿Financia o arrienda un auto en Florida? El mínimo del estado no le basta al banco. Qué es la cobertura completa, deducibles, beneficiario, GAP y el comprobante en el concesionario.",
        intro:
          "Florida solo exige $10,000 de PIP y $10,000 de daños a la propiedad para registrar un auto, pero un banco o una compañía de arrendamiento que es dueña de parte de su auto pide más. Aquí le explicamos qué suelen exigir, qué pasa si no lo cumple y cómo tener el comprobante listo antes de ir al concesionario.",
        takeaways: [
          "Casi todos los bancos y compañías de arrendamiento exigen cobertura amplia y de choque (lo que muchos llaman \"cobertura completa\"), no solo el mínimo del estado.",
          "El banco normalmente fija un deducible máximo y debe aparecer en su póliza como beneficiario de pérdida.",
          "Si su seguro vence, el banco puede comprar un seguro para el auto y sumarlo a su préstamo. Protege solo al banco y suele costar mucho más.",
          "Llame a su aseguradora o a su corredor antes de ir al concesionario, para salir con un comprobante que muestre su auto nuevo.",
        ],
        sections: [
          {
            h: "Lo que suelen exigir los bancos",
            p: ["Su contrato de préstamo o de arrendamiento indica las reglas exactas, pero la mayoría incluye:"],
            list: [
              "La Protección contra Lesiones Personales (PIP) y la Responsabilidad por Daños a la Propiedad (PDL) que exige Florida.",
              "Cobertura amplia (comprehensive), para robo, incendio, tormentas, inundaciones y otros daños que no son un choque.",
              "Cobertura de choque (collision), para los daños a su auto en un accidente.",
              "Un deducible máximo para la cobertura amplia y de choque. Revise el número en su contrato antes de elegir un deducible más alto para ahorrar.",
              "El banco como beneficiario de pérdida, para que el pago del seguro por una pérdida total se use para pagar el préstamo.",
            ],
          },
          {
            h: "Los autos arrendados (lease) suelen necesitar más",
            p: [
              "Las compañías de arrendamiento muchas veces exigen límites de Responsabilidad por Lesiones Corporales mucho más altos de lo que pide Florida, y a veces se ponen como asegurado adicional. Su contrato de arrendamiento indica los límites exactos. Búsquelos antes de firmar para que la cotización coincida con lo que pide el contrato.",
            ],
          },
          {
            h: "Qué pasa si no mantiene la cobertura",
            p: [
              "Si su seguro vence o le quita la cobertura amplia y de choque, la mayoría de los contratos permiten que el banco compre un seguro para el auto y se lo cobre a usted. La Oficina para la Protección Financiera del Consumidor (CFPB) lo llama seguro impuesto (force-placed). Protege solo al banco, no a usted, y suele costar mucho más que una póliza que usted compre. Algunos bancos también cobran un seguro de interés único del vendedor (VSI), que igualmente protege el interés del banco en el auto, no a usted.",
              "Si ya tiene su propia cobertura, envíele el comprobante al banco de inmediato para que no le pongan una póliza duplicada.",
            ],
          },
          {
            h: "La cobertura GAP",
            p: [
              "Un auto nuevo puede valer menos de lo que se debe del préstamo durante los primeros años. El GAP cubre parte o toda esa diferencia después de una pérdida total. Lo venden concesionarios, bancos y algunas aseguradoras, así que compare el precio y lo que cubre antes de comprarlo, y lea en el contrato lo que excluye.",
            ],
          },
          {
            h: "El comprobante antes de salir del concesionario",
            p: [
              "El concesionario y la oficina de placas necesitan un comprobante de seguro que muestre su auto nuevo. Muchas pólizas le dan un plazo corto para agregar un auto recién comprado, pero ese plazo depende de su póliza, y el concesionario igual necesita el comprobante el día que se lleva el auto. Lo más fácil es llamar a su aseguradora o a su corredor antes de ir, darles el VIN en cuanto lo tenga y pedir una tarjeta o binder actualizado.",
            ],
          },
        ],
        faq: [
          {
            q: "¿El mínimo de Florida alcanza para un auto financiado?",
            a: "No. El mínimo de Florida ($10,000 de PIP y $10,000 de daños a la propiedad) le permite registrar el auto, pero los bancos y las compañías de arrendamiento casi siempre exigen además cobertura amplia y de choque, un deducible máximo y aparecer como beneficiario de pérdida.",
          },
          {
            q: "¿Qué significa \"cobertura completa\"?",
            a: "No es un término oficial. Normalmente significa las coberturas que exige el estado más la cobertura amplia y de choque. Muchos conductores también agregan Responsabilidad por Lesiones Corporales y cobertura contra Conductores sin Seguro, que el mínimo no incluye.",
          },
          {
            q: "¿Puedo bajar mi pago con un deducible más alto?",
            a: "Muchas veces sí, pero solo hasta el deducible máximo que permite su banco. Un deducible más alto también significa pagar más de su bolsillo después de un reclamo.",
          },
          {
            q: "¿Pueden cotizarme el seguro de un auto que voy a comprar?",
            a: "Sí. Llámenos con el año, la marca y el modelo (y el VIN si lo tiene) y los requisitos del banco. Comparamos aseguradoras y podemos enviarle el comprobante de seguro al concesionario, en español o en inglés.",
          },
        ],
        relatedLabel: "Cotice el seguro de su auto financiado",
      },
    },
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guideSlugs = () => GUIDES.map((g) => ({ slug: g.slug }));
