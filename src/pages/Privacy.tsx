// ponytail: legal text in Spanish only, outside i18n; translate if the app targets other markets.
const CONTACT_EMAIL = "j2a0a0a5@gmail.com";
const UPDATED_AT = "1 de diciembre de 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "Qué datos recopilamos",
    body: [
      "Datos de cuenta: nombre, correo electrónico y, si inicias sesión con Google, tu nombre, correo y foto de perfil públicos de Google.",
      "Datos que tú registras: cuentas, movimientos, categorías, presupuestos, deudas, pagos recurrentes y metas de ahorro.",
      "Si vinculas Telegram, el identificador de tu chat para poder responderte desde el bot.",
    ],
  },
  {
    title: "Para qué los usamos",
    body: [
      "Únicamente para prestarte el servicio: guardar tus registros, calcular saldos y estadísticas, y enviarte recordatorios que tú activas.",
      "No vendemos, alquilamos ni compartimos tus datos con terceros para publicidad.",
    ],
  },
  {
    title: "Datos de Google",
    body: [
      "Solo pedimos los permisos básicos de Google (correo, perfil y openid) para identificarte al iniciar sesión.",
      "El uso de la información recibida de las APIs de Google cumple con la Política de Datos de Usuario de los Servicios de API de Google, incluidos los requisitos de Uso Limitado.",
    ],
  },
  {
    title: "Dónde se guardan",
    body: [
      "Tus datos se almacenan en servidores administrados por el equipo de Platica, con acceso protegido por contraseña o inicio de sesión de Google.",
    ],
  },
  {
    title: "Tus derechos",
    body: [
      `Puedes pedir una copia de tus datos o la eliminación de tu cuenta y de todos tus registros escribiendo a ${CONTACT_EMAIL}.`,
    ],
  },
];

const Privacy = () => (
  <main className="mx-auto min-h-screen max-w-2xl bg-background px-4 py-10 text-foreground">
    <h1 className="mb-2 text-3xl font-bold">Política de Privacidad de Platica</h1>
    <p className="mb-8 text-sm text-muted-foreground">Última actualización: {UPDATED_AT}</p>
    {sections.map((section) => (
      <section key={section.title} className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">{section.title}</h2>
        {section.body.map((paragraph) => (
          <p key={paragraph} className="mb-2 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
    ))}
    <p className="mt-8 text-sm text-muted-foreground">
      Contacto: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </p>
  </main>
);

export default Privacy;
