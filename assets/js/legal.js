/* Підставляє дані продавця з config.js у політику конфіденційності. */
(() => {
  const { brand, seller, contacts } = window.SHOP;
  const row = (label, value) => {
    const li = document.createElement("li");
    li.textContent = `${label}: ${value}`;
    return li;
  };
  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = brand));
  document.querySelector("[data-seller]").textContent = [seller.name, seller.code, seller.address].filter(Boolean).join(", ");

  const later = "буде вказано до початку приймання замовлень";
  document.querySelector("#seller-list").append(
    row("Назва", seller.name || later),
    row("РНОКПП або код ЄДРПОУ", seller.code || later),
    row("Адреса", seller.address || later),
    row("Електронна пошта", contacts.email || later),
    ...(contacts.phone ? [row("Телефон", contacts.phone)] : [])
  );

  const rights = document.querySelector("#rights-contact");
  if (contacts.email) {
    const a = document.createElement("a");
    a.href = `mailto:${contacts.email}`;
    a.textContent = contacts.email;
    rights.append("Напишіть нам на ", a, ". Відповімо не пізніше ніж за 30 календарних днів.");
  } else rights.textContent = "Напишіть на електронну пошту продавця з розділу 1. Відповімо не пізніше ніж за 30 календарних днів.";
})();
