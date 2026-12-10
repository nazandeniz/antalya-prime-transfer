import type { Language } from "@/lib/content-types";

type NoticeSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type NoticeCopy = {
  title: string;
  subtitle: string;
  updated: string;
  intro: string;
  provisionalTitle: string;
  provisionalBody: string;
  sections: NoticeSection[];
  contactTitle: string;
  contactBody: string;
  contactEmail: string;
  contactAddress: string;
  closing: string;
};

const business = {
  name: "Antalya Prime Transfer",
  address: "Orta Mahallesi, Kız Deresi No: 9C, Serik/Antalya, Türkiye",
  email: "booking@antalyaprimetransfer.com",
  phone: "+90 537 823 75 24",
};

const copy: Record<Language, NoticeCopy> = {
  tr: {
    title: "KVKK Aydınlatma Metni",
    subtitle: "Kişisel verilerinizin işlenmesine ilişkin bilgilendirme",
    updated: "Son güncelleme: 10 Aralık 2026",
    intro: "Bu metin, Antalya Prime Transfer internet sitesi üzerinden gönderilen iletişim ve transfer talepleri kapsamında kişisel verilerin nasıl işlendiğini açıklar. Aydınlatma metni, açık rıza talebi değildir; açık rıza gereken ayrı işlemler için ayrıca ve özgür iradeyle onay alınır.",
    provisionalTitle: "Ön bilgilendirme",
    provisionalBody: "Bu ilk sürüm, internet sitesinin mevcut formu, transfer talep aracı ve çerez tercihleri incelenerek hazırlanmıştır. İşletmenin resmî sicil/vergi unvanı, veri saklama süreleri ve hizmet sağlayıcılarla yapılan yurt dışı aktarım düzenlemeleri işletme kayıtları ve sözleşmeleri üzerinden ayrıca doğrulanmalıdır. Bu bilgiler kesinleştirildiğinde metin güncellenecektir.",
    sections: [
      {
        title: "1. Veri sorumlusu",
        paragraphs: [
          "İnternet sitesi üzerinde kullanılan işletme adı: Antalya Prime Transfer.",
          "Adres: Orta Mahallesi, Kız Deresi No: 9C, Serik/Antalya, Türkiye.",
          "E-posta: booking@antalyaprimetransfer.com · Telefon: +90 537 823 75 24.",
          "Bu metinde işletmenin kullanıcıya bildirilen adı kullanılmıştır. Resmî ticaret veya vergi kayıtlarında farklı bir tam unvan bulunuyorsa, veri sorumlusu kimliği bu kayıtlarla uyumlu olacak şekilde güncellenmelidir."
        ]
      },
      {
        title: "2. İşlenebilen kişisel veriler",
        bullets: [
          "İletişim formu: ad-soyad, e-posta adresi ve mesajınızda kendi isteğinizle paylaştığınız bilgiler.",
          "Transfer talebi: seçtiğiniz alış ve varış noktası, transfer tarihi, yolcu sayısı ve dil tercihi. Bu bilgiler WhatsApp üzerinden gönderilmek üzere mesaj hâline getirilir.",
          "Çerez/analitik tercihi: analitik çerezleri kabul veya reddetme tercihiniz. Google Analytics yalnızca kabul etmeniz hâlinde etkinleştirilir.",
          "Analitik veriler: kabul etmeniz hâlinde sayfa ve etkileşim ölçümleri; transfer talebi etkinliğinde rota, tarih, yolcu sayısı ve dil bilgisi."
        ],
        paragraphs: [
          "Web sitesi formu üzerinden kimlik numarası, pasaport, ödeme kartı veya özel nitelikli kişisel veri istenmez. Mesaj alanına bu tür bilgileri yazmamanızı rica ederiz."
        ]
      },
      {
        title: "3. İşleme amaçları ve hukuki sebepler",
        paragraphs: [
          "Form aracılığıyla gönderdiğiniz talebi almak, size cevap vermek, transfer ihtiyacınızı değerlendirmek ve talebiniz doğrultusunda rezervasyon öncesi işlemleri yürütmek için iletişim ve talep verileri işlenir. Bu işlemler, talebiniz üzerine sözleşmenin kurulması için gerekli adımların atılması hukuki sebebine (6698 sayılı Kanun m. 5/2-c) dayanabilir.",
          "Web sitesinin kötüye kullanımını önlemek ve form güvenliğini sağlamak için gerekli sınırlı teknik kontroller, şartları oluştuğunda veri sorumlusunun meşru menfaati (m. 5/2-f) kapsamında yürütülebilir.",
          "Google Analytics ölçümü yalnızca analitik çerezlerini kabul etmeniz hâlinde yapılır ve bu işlem açık rızanıza (m. 5/1) dayanır. Reddetmeniz hâlinde analitik aracı etkinleştirilmez.",
          "Bir talep rezervasyona dönüşürse, sonradan doğabilecek sözleşmesel ve yasal yükümlülükler için gerekli bilgiler ilgili mevzuatın izin verdiği hukuki sebepler kapsamında ayrıca işlenebilir."
        ]
      },
      {
        title: "4. Toplama yöntemi",
        paragraphs: [
          "Veriler; internet sitesindeki iletişim formunu doldurmanız, transfer aracı üzerinden seçim yapmanız, WhatsApp bağlantısını kullanmanız veya telefon/e-posta yoluyla bizimle iletişime geçmeniz suretiyle elektronik ortamda elde edilir. Analitik veriler, yalnızca tercih ekranında kabul vermenizden sonra Google Analytics aracılığıyla toplanır."
        ]
      },
      {
        title: "5. Verilerin aktarılabileceği alıcılar",
        paragraphs: [
          "Veriler, yalnızca ilgili talebin yürütülmesi ve sitenin çalışması için gerekli olduğu ölçüde, işletme adına yetkili kişilerle ve kullanılan teknik hizmet sağlayıcılarla paylaşılabilir. Mevcut site altyapısında bu hizmetler; barındırma için Vercel, iletişim e-postasının gönderimi için Resend, gelen kutusu için Zoho Mail ve yalnızca onay verilirse analitik için Google Analytics'tir.",
          "WhatsApp bağlantısını açıp mesajı göndermeyi seçerseniz, mesaj içeriği WhatsApp/Meta platformuna iletilir. Bu platformun kendi gizlilik şartları ayrıca geçerlidir. İşletme, kişisel verileri reklam veya pazarlama amacıyla üçüncü kişilere satmaz."
        ]
      },
      {
        title: "6. Yurt dışına aktarım hakkında",
        paragraphs: [
          "Yukarıda belirtilen bazı teknik hizmet sağlayıcılar verileri Türkiye dışındaki altyapılarda işleyebilir. Sağlayıcıların fiilî veri merkezi konumları, alt işleyenleri, sözleşmeleri ve 6698 sayılı Kanun'un 9. maddesi kapsamındaki aktarım şartları işletmenin güncel sağlayıcı sözleşmeleri üzerinden doğrulanmalıdır. Bu hususlar doğrulanmadan belirli bir aktarım mekanizmasının kullanıldığı iddia edilmemektedir."
        ]
      },
      {
        title: "7. Saklama süresi ve güvenlik",
        paragraphs: [
          "Talep bilgileri, talebi sonuçlandırmak ve olası rezervasyon iletişimini yürütmek için gerekli süre boyunca; rezervasyona dönüşen işlemlere ilişkin kayıtlar ise uygulanabilir yasal saklama süreleri boyunca tutulur. Analitik veriler Google'ın saklama ayarlarına ve kullanıcının tercihine tabidir.",
          "İşletme, amaç için gerekli süre sona erdiğinde ve saklama yükümlülüğü kalmadığında verileri silmeli, yok etmeli veya anonim hâle getirmelidir. Kesin saklama süreleri ve imha takvimi işletmenin kayıtlarıyla belirlenerek bu metne eklenmelidir."
        ]
      },
      {
        title: "8. Kanun kapsamındaki haklarınız",
        paragraphs: [
          "6698 sayılı Kanun'un 11. maddesi uyarınca veri sorumlusuna başvurarak:"
        ],
        bullets: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenebilir ve işlenmişse bilgi talep edebilirsiniz.",
          "İşleme amacını ve verilerin amaca uygun kullanılıp kullanılmadığını öğrenebilirsiniz.",
          "Yurt içinde veya yurt dışında verilerin aktarıldığı üçüncü kişileri öğrenebilirsiniz.",
          "Eksik veya yanlış işlenen verilerin düzeltilmesini isteyebilirsiniz.",
          "Kanundaki şartlar çerçevesinde verilerin silinmesini veya yok edilmesini isteyebilirsiniz.",
          "Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteyebilirsiniz.",
          "Münhasıran otomatik sistemlerle analiz sonucunda aleyhinize bir sonuç ortaya çıkmasına itiraz edebilirsiniz.",
          "Kanuna aykırı veri işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep edebilirsiniz."
        ]
      }
    ],
    contactTitle: "Başvuru ve iletişim",
    contactBody: "Kanun kapsamındaki taleplerinizi kimliğinizi doğrulamaya elverişli bilgilerle birlikte aşağıdaki e-posta adresine veya posta adresine iletebilirsiniz. Talebiniz, niteliğine göre en kısa sürede ve mevzuatta öngörülen en geç 30 günlük süre içinde cevaplandırılır. Güvenlik için ek kimlik doğrulaması istenebilir.",
    contactEmail: business.email,
    contactAddress: business.address,
    closing: "Bu metin 6698 sayılı Kişisel Verilerin Korunması Kanunu hakkında bilgilendirme amacı taşır. İşletmenin fiilî veri akışları ve resmî kayıtlarıyla uyumlu son sürümün yayımlanması işletmenin sorumluluğundadır."
  },
  en: {
    title: "Personal Data Protection Notice (KVKK)",
    subtitle: "How personal data is processed when you use this website",
    updated: "Last updated: 10 December 2026",
    intro: "This notice explains how Antalya Prime Transfer processes personal data submitted through this website's contact and transfer-request features. This notice is not a request for consent. Where consent is legally required for a separate activity, it will be requested separately and freely.",
    provisionalTitle: "Preliminary notice",
    provisionalBody: "This first version is based on the website's current contact form, transfer-request tool and cookie preferences. The business's registered legal/tax name, exact retention periods and international-transfer arrangements with service providers must still be checked against business records and contracts. This notice will be updated once those details are confirmed.",
    sections: [
      {
        title: "1. Data controller",
        paragraphs: [
          "Business name shown on this website: Antalya Prime Transfer.",
          "Address: Orta Mahallesi, Kız Deresi No: 9C, Serik/Antalya, Türkiye.",
          "Email: booking@antalyaprimetransfer.com · Phone: +90 537 823 75 24.",
          "The business name supplied for this notice is used here. If the registered trade or tax name is different, the controller's identity must be updated to match the official records."
        ]
      },
      {
        title: "2. Personal data that may be processed",
        bullets: [
          "Contact form: your name, email address and information you choose to include in your message.",
          "Transfer request: selected pick-up and drop-off locations, transfer date, passenger count and language preference. These details are formatted into a message for WhatsApp.",
          "Cookie/analytics preference: whether you accept or reject analytics. Google Analytics is enabled only after you accept.",
          "Analytics data: page and interaction measurements after consent; the transfer-request event may include route, date, passenger count and language."
        ],
        paragraphs: [
          "The website form does not ask for identity numbers, passport details, payment-card data or special-category personal data. Please do not include such information in the message field."
        ]
      },
      {
        title: "3. Purposes and legal bases",
        paragraphs: [
          "Contact and request details are processed to receive your enquiry, respond to you, assess your transfer needs and take steps at your request before a possible booking. The relevant legal basis may be taking steps at the data subject's request before entering into a contract (Article 5(2)(c) of Law No. 6698).",
          "Limited technical checks to protect the form and prevent misuse may, where the conditions are met, rely on the controller's legitimate interests (Article 5(2)(f)).",
          "Google Analytics measurement takes place only if you accept analytics cookies and is based on your consent (Article 5(1)). If you reject, the analytics tool is not enabled.",
          "If an enquiry becomes a booking, information required for contractual and statutory obligations may be processed separately on the applicable legal basis."
        ]
      },
      {
        title: "4. How data is collected",
        paragraphs: [
          "Data is collected electronically when you submit the website contact form, make selections in the transfer tool, choose to use the WhatsApp link, or contact the business by phone or email. Analytics data is collected through Google Analytics only after you accept it in the preference panel."
        ]
      },
      {
        title: "5. Recipients of personal data",
        paragraphs: [
          "Data may be shared, only to the extent needed to handle the request and operate the website, with authorised business personnel and technical service providers. The current website infrastructure uses Vercel for hosting, Resend to send contact emails, Zoho Mail for the receiving mailbox, and Google Analytics for analytics only after consent.",
          "If you open the WhatsApp link and choose to send the message, its contents are sent to the WhatsApp/Meta platform. That platform's own privacy terms also apply. The business does not sell personal data to third parties for advertising or marketing."
        ]
      },
      {
        title: "6. International transfers",
        paragraphs: [
          "Some technical service providers listed above may process data on infrastructure outside Türkiye. Their actual data-centre locations, subprocessors, contracts and the transfer conditions under Article 9 of Law No. 6698 must be verified against the business's current provider agreements. No specific transfer mechanism is claimed until that review is completed."
        ]
      },
      {
        title: "7. Retention and security",
        paragraphs: [
          "Enquiry details are kept for the time needed to handle the request and related booking communication. Records connected with a completed booking are kept for applicable statutory retention periods. Analytics data is subject to Google's retention settings and the user's choice.",
          "When the purpose ends and no retention obligation remains, the business must delete, destroy or anonymise the data. Exact retention periods and the deletion schedule should be determined from the business's records and added to this notice."
        ]
      },
      {
        title: "8. Your rights under the law",
        paragraphs: [
          "Under Article 11 of Law No. 6698, you may apply to the data controller to:"
        ],
        bullets: [
          "Learn whether your personal data is being processed and request information about it.",
          "Learn the purposes of processing and whether data is used in line with those purposes.",
          "Learn the third parties to whom data is transferred in Türkiye or abroad.",
          "Request correction of incomplete or inaccurate data.",
          "Request deletion or destruction where the legal conditions are met.",
          "Request that correction, deletion or destruction be notified to recipients.",
          "Object to a result against you arising solely from automated analysis.",
          "Claim compensation for damage caused by unlawful processing."
        ]
      }
    ],
    contactTitle: "Applications and contact",
    contactBody: "You may submit requests under the law, together with information that allows your identity to be verified, to the email or postal address below. Requests are answered as soon as possible and within the statutory maximum period of 30 days, depending on their nature. Additional identity verification may be requested for security.",
    contactEmail: business.email,
    contactAddress: business.address,
    closing: "This notice provides information about Turkish Personal Data Protection Law No. 6698 (KVKK). The business is responsible for publishing a final version that matches its actual data flows and official records."
  },
  de: {
    title: "Datenschutzhinweis (türkisches KVKK)",
    subtitle: "Informationen zur Verarbeitung personenbezogener Daten auf dieser Website",
    updated: "Zuletzt aktualisiert: 10. Dezember 2026",
    intro: "Dieser Hinweis erläutert, wie Antalya Prime Transfer personenbezogene Daten verarbeitet, die über das Kontaktformular und die Transferanfrage dieser Website übermittelt werden. Dieser Hinweis ist keine Einwilligung. Soweit für einen gesonderten Vorgang eine Einwilligung erforderlich ist, wird sie separat und freiwillig eingeholt.",
    provisionalTitle: "Vorläufiger Hinweis",
    provisionalBody: "Diese erste Fassung basiert auf dem aktuellen Kontaktformular, dem Transferanfrage-Tool und den Cookie-Einstellungen der Website. Die eingetragene rechtliche bzw. steuerliche Unternehmensbezeichnung, konkrete Aufbewahrungsfristen und Vereinbarungen zur Übermittlung ins Ausland müssen noch anhand der Geschäftsunterlagen und Verträge geprüft werden. Nach Bestätigung werden diese Angaben aktualisiert.",
    sections: [
      {
        title: "1. Verantwortlicher",
        paragraphs: [
          "Auf dieser Website verwendete Geschäftsbezeichnung: Antalya Prime Transfer.",
          "Anschrift: Orta Mahallesi, Kız Deresi No: 9C, Serik/Antalya, Türkiye.",
          "E-Mail: booking@antalyaprimetransfer.com · Telefon: +90 537 823 75 24.",
          "Hier wird die für diesen Hinweis angegebene Geschäftsbezeichnung verwendet. Falls die amtlich eingetragene Handels- oder Steuerbezeichnung abweicht, muss die Identität des Verantwortlichen entsprechend den offiziellen Unterlagen angepasst werden."
        ]
      },
      {
        title: "2. Möglicherweise verarbeitete personenbezogene Daten",
        bullets: [
          "Kontaktformular: Name, E-Mail-Adresse und Angaben, die Sie freiwillig in Ihrer Nachricht machen.",
          "Transferanfrage: ausgewählter Abhol- und Zielort, Transferdatum, Anzahl der Fahrgäste und Spracheinstellung. Diese Angaben werden als Nachricht für WhatsApp formatiert.",
          "Cookie-/Analysepräferenz: Ihre Entscheidung, Analysefunktionen anzunehmen oder abzulehnen. Google Analytics wird erst nach Ihrer Zustimmung aktiviert.",
          "Analysedaten: nach Zustimmung Seiten- und Interaktionsmessungen; das Ereignis einer Transferanfrage kann Route, Datum, Fahrgastzahl und Sprache enthalten."
        ],
        paragraphs: [
          "Über das Website-Formular werden keine Ausweisnummern, Passdaten, Zahlungskartendaten oder besonderen Kategorien personenbezogener Daten angefordert. Bitte geben Sie solche Daten nicht in das Nachrichtenfeld ein."
        ]
      },
      {
        title: "3. Zwecke und Rechtsgrundlagen",
        paragraphs: [
          "Kontakt- und Anfragedaten werden verarbeitet, um Ihre Anfrage entgegenzunehmen, zu beantworten, Ihren Transferbedarf zu prüfen und auf Ihren Wunsch vor einer möglichen Buchung erforderliche Schritte vorzunehmen. Rechtsgrundlage kann Artikel 5 Absatz 2 Buchstabe c des türkischen Gesetzes Nr. 6698 sein (vorvertragliche Schritte auf Anfrage der betroffenen Person).",
          "Begrenzte technische Prüfungen zum Schutz des Formulars und zur Verhinderung von Missbrauch können, soweit die Voraussetzungen vorliegen, auf berechtigte Interessen des Verantwortlichen gestützt werden (Artikel 5 Absatz 2 Buchstabe f).",
          "Google-Analytics-Messungen erfolgen nur, wenn Sie Analyse-Cookies akzeptieren, und beruhen auf Ihrer Einwilligung (Artikel 5 Absatz 1). Bei Ablehnung wird das Analysetool nicht aktiviert.",
          "Wird aus einer Anfrage eine Buchung, können für vertragliche und gesetzliche Pflichten erforderliche Informationen auf der jeweils einschlägigen Rechtsgrundlage gesondert verarbeitet werden."
        ]
      },
      {
        title: "4. Erhebungsmethoden",
        paragraphs: [
          "Die Daten werden elektronisch erhoben, wenn Sie das Kontaktformular absenden, im Transfer-Tool eine Auswahl treffen, den WhatsApp-Link verwenden oder das Unternehmen telefonisch bzw. per E-Mail kontaktieren. Analysedaten werden über Google Analytics erst nach Ihrer Zustimmung im Präferenzfenster erhoben."
        ]
      },
      {
        title: "5. Empfänger der Daten",
        paragraphs: [
          "Daten können nur soweit erforderlich, um die Anfrage zu bearbeiten und die Website zu betreiben, an berechtigte Personen des Unternehmens und technische Dienstleister weitergegeben werden. Die aktuelle Website-Infrastruktur verwendet Vercel für das Hosting, Resend für den Versand von Kontakt-E-Mails, Zoho Mail für das Empfangspostfach und Google Analytics für Analysen nur nach Zustimmung.",
          "Wenn Sie den WhatsApp-Link öffnen und die Nachricht senden, werden deren Inhalte an WhatsApp/Meta übermittelt. Zusätzlich gelten die Datenschutzbedingungen dieser Plattform. Das Unternehmen verkauft personenbezogene Daten nicht zu Werbe- oder Marketingzwecken an Dritte."
        ]
      },
      {
        title: "6. Übermittlungen ins Ausland",
        paragraphs: [
          "Einige der genannten technischen Dienstleister können Daten auf Infrastrukturen außerhalb der Türkei verarbeiten. Die tatsächlichen Rechenzentrumsstandorte, Unterauftragsverarbeiter, Verträge und Voraussetzungen für Übermittlungen nach Artikel 9 des Gesetzes Nr. 6698 müssen anhand der aktuellen Anbietervereinbarungen geprüft werden. Solange diese Prüfung nicht abgeschlossen ist, wird kein bestimmter Übermittlungsmechanismus behauptet."
        ]
      },
      {
        title: "7. Speicherdauer und Sicherheit",
        paragraphs: [
          "Anfragedaten werden so lange gespeichert, wie es zur Bearbeitung der Anfrage und der damit verbundenen Buchungskommunikation erforderlich ist. Unterlagen zu abgeschlossenen Buchungen werden für die jeweils geltenden gesetzlichen Aufbewahrungsfristen gespeichert. Für Analysedaten gelten die Speichereinstellungen von Google und die Entscheidung des Nutzers.",
          "Nach Wegfall des Zwecks und Ablauf gesetzlicher Aufbewahrungspflichten muss das Unternehmen die Daten löschen, vernichten oder anonymisieren. Konkrete Fristen und ein Löschplan sind anhand der Geschäftsunterlagen festzulegen und in diesen Hinweis aufzunehmen."
        ]
      },
      {
        title: "8. Ihre Rechte nach dem Gesetz",
        paragraphs: [
          "Nach Artikel 11 des Gesetzes Nr. 6698 können Sie beim Verantwortlichen beantragen:"
        ],
        bullets: [
          "Auskunft darüber, ob Ihre personenbezogenen Daten verarbeitet werden, und Informationen über die Verarbeitung zu erhalten.",
          "Die Verarbeitungszwecke und die zweckgemäße Verwendung zu erfahren.",
          "Die Empfänger in der Türkei oder im Ausland zu erfahren.",
          "Die Berichtigung unvollständiger oder unrichtiger Daten zu verlangen.",
          "Die Löschung oder Vernichtung unter den gesetzlichen Voraussetzungen zu verlangen.",
          "Die Mitteilung einer Berichtigung, Löschung oder Vernichtung an Empfänger zu verlangen.",
          "Einem ausschließlich automatisiert erstellten, nachteiligen Ergebnis zu widersprechen.",
          "Schadensersatz zu verlangen, wenn Ihnen durch eine rechtswidrige Verarbeitung ein Schaden entsteht."
        ]
      }
    ],
    contactTitle: "Anträge und Kontakt",
    contactBody: "Anträge nach dem Gesetz können Sie zusammen mit Angaben zur Identitätsprüfung an die unten angegebene E-Mail- oder Postanschrift richten. Sie werden je nach Art des Antrags so schnell wie möglich und spätestens innerhalb der gesetzlichen Frist von 30 Tagen beantwortet. Aus Sicherheitsgründen kann ein zusätzlicher Identitätsnachweis verlangt werden.",
    contactEmail: business.email,
    contactAddress: business.address,
    closing: "Dieser Hinweis informiert über das türkische Gesetz Nr. 6698 zum Schutz personenbezogener Daten (KVKK). Das Unternehmen ist dafür verantwortlich, eine endgültige Fassung zu veröffentlichen, die den tatsächlichen Datenflüssen und offiziellen Unterlagen entspricht."
  },
  ru: {
    title: "Уведомление об обработке персональных данных (KVKK)",
    subtitle: "Информация об обработке персональных данных на этом сайте",
    updated: "Последнее обновление: 10 декабря 2026 г.",
    intro: "В этом уведомлении объясняется, как Antalya Prime Transfer обрабатывает персональные данные, которые вы передаёте через контактную форму и инструмент запроса трансфера на сайте. Это уведомление не является запросом согласия. Если для отдельной операции требуется согласие, оно запрашивается отдельно и добровольно.",
    provisionalTitle: "Предварительное уведомление",
    provisionalBody: "Эта первая версия подготовлена на основе действующей контактной формы, инструмента запроса трансфера и настроек файлов cookie. Официальное юридическое/налоговое наименование предприятия, точные сроки хранения и условия международной передачи данных поставщикам услуг ещё необходимо сверить с документами предприятия и договорами. После подтверждения этих сведений уведомление будет обновлено.",
    sections: [
      {
        title: "1. Оператор персональных данных",
        paragraphs: [
          "Наименование, используемое на сайте: Antalya Prime Transfer.",
          "Адрес: Orta Mahallesi, Kız Deresi No: 9C, Serik/Antalya, Türkiye.",
          "Электронная почта: booking@antalyaprimetransfer.com · Телефон: +90 537 823 75 24.",
          "В этом уведомлении используется указанное для сайта наименование предприятия. Если официальное торговое или налоговое наименование отличается, сведения об операторе необходимо привести в соответствие с официальными документами."
        ]
      },
      {
        title: "2. Какие персональные данные могут обрабатываться",
        bullets: [
          "Контактная форма: имя и фамилия, адрес электронной почты и сведения, которые вы добровольно укажете в сообщении.",
          "Запрос трансфера: выбранные место отправления и пункт назначения, дата трансфера, количество пассажиров и язык. Эти сведения формируются в сообщение для WhatsApp.",
          "Настройки файлов cookie/аналитики: ваш выбор принять или отклонить аналитические технологии. Google Analytics включается только после вашего согласия.",
          "Аналитические данные: после согласия — данные о просмотрах страниц и взаимодействиях; событие запроса трансфера может включать маршрут, дату, количество пассажиров и язык."
        ],
        paragraphs: [
          "Сайт не запрашивает через форму номера удостоверений личности, паспортные данные, данные банковских карт или специальные категории персональных данных. Просим не указывать такие сведения в поле сообщения."
        ]
      },
      {
        title: "3. Цели и правовые основания обработки",
        paragraphs: [
          "Контактные данные и сведения из запроса обрабатываются для получения и рассмотрения обращения, ответа вам, оценки потребности в трансфере и выполнения по вашей просьбе действий до возможного бронирования. Правовым основанием может быть необходимость предпринять действия до заключения договора по запросу субъекта данных (статья 5(2)(c) Закона Турции № 6698).",
          "Ограниченные технические проверки для защиты формы и предотвращения злоупотреблений, при наличии законных условий, могут основываться на законном интересе оператора (статья 5(2)(f)).",
          "Google Analytics используется только после вашего согласия на аналитические файлы cookie и на основании согласия (статья 5(1)). При отказе аналитический инструмент не включается.",
          "Если обращение приводит к бронированию, сведения, необходимые для исполнения договора и установленных законом обязанностей, могут обрабатываться отдельно на соответствующем правовом основании."
        ]
      },
      {
        title: "4. Способы получения данных",
        paragraphs: [
          "Данные собираются в электронной форме, когда вы отправляете контактную форму, выбираете параметры в инструменте трансфера, переходите по ссылке WhatsApp или связываетесь с предприятием по телефону либо электронной почте. Аналитические данные через Google Analytics собираются только после вашего выбора в окне настроек."
        ]
      },
      {
        title: "5. Получатели персональных данных",
        paragraphs: [
          "Данные могут передаваться только в необходимом объёме уполномоченным сотрудникам предприятия и техническим поставщикам услуг для обработки обращения и работы сайта. В текущей инфраструктуре сайта используются Vercel для хостинга, Resend для отправки контактных писем, Zoho Mail для почтового ящика и Google Analytics для аналитики только после согласия.",
          "Если вы открываете ссылку WhatsApp и отправляете сообщение, его содержание передаётся платформе WhatsApp/Meta. Также применяются собственные условия конфиденциальности этой платформы. Предприятие не продаёт персональные данные третьим лицам для рекламы или маркетинга."
        ]
      },
      {
        title: "6. Передача данных за пределы Турции",
        paragraphs: [
          "Некоторые указанные технические поставщики могут обрабатывать данные на инфраструктуре за пределами Турции. Фактическое расположение центров обработки данных, субподрядчики, договоры и условия передачи в соответствии со статьёй 9 Закона № 6698 должны быть проверены по действующим договорам предприятия с поставщиками. До завершения такой проверки конкретный механизм передачи не заявляется."
        ]
      },
      {
        title: "7. Сроки хранения и безопасность",
        paragraphs: [
          "Сведения об обращении хранятся в течение времени, необходимого для рассмотрения запроса и связанной с ним коммуникации по бронированию. Документы по завершённому бронированию хранятся в течение применимых установленных законом сроков. Для аналитических данных действуют настройки хранения Google и выбор пользователя.",
          "После достижения цели обработки и окончания обязательных сроков хранения предприятие должно удалить, уничтожить или обезличить данные. Конкретные сроки и график удаления необходимо определить на основании документов предприятия и включить в это уведомление."
        ]
      },
      {
        title: "8. Ваши права по закону",
        paragraphs: [
          "В соответствии со статьёй 11 Закона № 6698 вы вправе обратиться к оператору и:"
        ],
        bullets: [
          "Узнать, обрабатываются ли ваши персональные данные, и запросить информацию об обработке.",
          "Узнать цели обработки и используется ли информация в соответствии с этими целями.",
          "Узнать третьих лиц, которым данные передаются в Турции или за её пределами.",
          "Потребовать исправления неполных или неточных данных.",
          "Потребовать удаления или уничтожения данных при наличии предусмотренных законом условий.",
          "Потребовать уведомить получателей об исправлении, удалении или уничтожении данных.",
          "Возразить против неблагоприятного результата, полученного исключительно в результате автоматизированного анализа.",
          "Потребовать возмещения ущерба, причинённого незаконной обработкой данных."
        ]
      }
    ],
    contactTitle: "Обращения и контакты",
    contactBody: "Запросы в рамках закона можно направить по указанному ниже адресу электронной почты или почтовому адресу, приложив сведения, позволяющие подтвердить вашу личность. Ответ предоставляется в кратчайший срок и не позднее установленного законом срока в 30 дней с учётом характера запроса. В целях безопасности может потребоваться дополнительная проверка личности.",
    contactEmail: business.email,
    contactAddress: business.address,
    closing: "Это уведомление содержит информацию о турецком Законе № 6698 о защите персональных данных (KVKK). Предприятие отвечает за публикацию окончательной версии, соответствующей фактическим процессам обработки данных и официальным документам."
  }
};

export default function PrivacyNotice({ lang }: { lang: Language }) {
  const t = copy[lang];
  const languageLinks = [
    { code: "tr" as const, label: "TR", href: "/kvkk/", name: "Türkçe" },
    { code: "en" as const, label: "EN", href: "/en/privacy-notice/", name: "English" },
    { code: "de" as const, label: "DE", href: "/de/datenschutzhinweise/", name: "Deutsch" },
    { code: "ru" as const, label: "RU", href: "/ru/uvedomlenie-o-personalnyh-dannyh/", name: "Русский" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white px-4 py-12 text-slate-800 sm:py-16">
      <article className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={lang === "tr" ? "/" : lang === "en" ? "/en/" : lang === "de" ? "/de/" : "/ru/"}
            className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-[#D4AF37] hover:text-slate-950"
          >
            {lang === "tr" ? "← Ana sayfaya dön" : lang === "de" ? "← Zur Startseite" : lang === "ru" ? "← На главную" : "← Back to home"}
          </a>
          <nav aria-label={lang === "tr" ? "Dil seçimi" : lang === "de" ? "Sprachauswahl" : lang === "ru" ? "Выбор языка" : "Language selection"} className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
            {languageLinks.map((item) => (
              <a
                key={item.code}
                href={item.href}
                hrefLang={item.code}
                aria-label={item.name}
                aria-current={lang === item.code ? "page" : undefined}
                className={"rounded-lg px-2.5 py-1.5 text-xs font-semibold transition " + (lang === item.code ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100")}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <header className="mt-8 border-b border-[#D4AF37]/40 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7625]">
            Antalya Prime Transfer
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{t.title}</h1>
          <p className="mt-3 text-lg text-slate-600">{t.subtitle}</p>
          <p className="mt-3 text-sm text-slate-500">{t.updated}</p>
        </header>

        <p className="mt-7 text-base leading-7 text-slate-700">{t.intro}</p>

        <aside className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <h2 className="font-semibold text-amber-950">{t.provisionalTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-amber-950/90">{t.provisionalBody}</p>
        </aside>

        <div className="mt-8 space-y-8">
          {t.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mt-3 text-[15px] leading-7 text-slate-700">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[15px] leading-7 text-slate-700">
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">{t.contactTitle}</h2>
          <p className="mt-3 text-[15px] leading-7 text-slate-700">{t.contactBody}</p>
          <div className="mt-5 space-y-2 text-sm text-slate-700">
            <p><strong>E-mail:</strong> <a className="underline decoration-[#D4AF37] underline-offset-4" href={`mailto:${t.contactEmail}`}>{t.contactEmail}</a></p>
            <p><strong>{lang === "tr" ? "Adres" : lang === "de" ? "Anschrift" : lang === "ru" ? "Адрес" : "Address"}:</strong> {t.contactAddress}</p>
            <p><strong>{lang === "tr" ? "Telefon" : lang === "de" ? "Telefon" : lang === "ru" ? "Телефон" : "Phone"}:</strong> <a className="underline decoration-[#D4AF37] underline-offset-4" href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a></p>
          </div>
        </section>

        <p className="mt-7 text-sm leading-6 text-slate-500">{t.closing}</p>
        <p className="mt-4 text-xs leading-5 text-slate-400">
          <a href="https://www.kvkk.gov.tr/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
            {lang === "tr" ? "Kişisel Verileri Koruma Kurumu" : lang === "de" ? "Türkische Datenschutzbehörde" : lang === "ru" ? "Управление по защите персональных данных Турции" : "Turkish Personal Data Protection Authority"}
          </a>
        </p>
      </article>
    </main>
  );
}
