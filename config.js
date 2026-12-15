/* ============================================================
   ZAÏNA Évents — CONFIG
   Pour activer un service : changez "status" en "available".
     available = disponible (bouton actif)
     soon      = bientôt disponible (bouton désactivé)
     prep      = en préparation (bouton désactivé)
   Pensez aussi à retirer la ligne <meta name="robots" content="noindex">
   dans la page du service quand vous l'activez (pour Google).
   ============================================================ */
window.ZAINA = {
  whatsapp: "21621000109",
  instagram: "https://www.instagram.com/zaina.tunisie?fqnt=MXhvcXg0NjVvYndsag==",
  facebook: "https://www.facebook.com/share/1F9a9r2V8H/?mibextid=wwXIfr",
  email: "Zaina.tunisie@gmail.com",
  services: [
    { id:"instants", status:"available", page:"instants.html", icon:"▣",
      name:{fr:"Instants", ar:"Instants"},
      short:{fr:"L’album photo & vidéo de vos invités, par simple QR code. Aucune application à installer.",
             ar:"ألبوم الصور والفيديوهات لضيوفكم عبر رمز QR بسيط. بدون أي تطبيق."} },
    { id:"mascotte", status:"soon", page:"mascotte.html", icon:"❀",
      name:{fr:"Mascotte gonflable", ar:"الدبدوب العملاق"},
      short:{fr:"Un ours en peluche géant qui danse, pose et fait sourire petits et grands.",
             ar:"دبدوب عملاق يرقص ويتصوّر مع الضيوف ويرسم الابتسامة على وجوه الصغار والكبار."} },
    { id:"coinphoto", status:"prep", page:"coin-photo.html", icon:"◎",
      name:{fr:"Coin photo", ar:"ركن التصوير"},
      short:{fr:"Un décor soigné et une lumière flatteuse pour des portraits inoubliables.",
             ar:"ديكور أنيق وإضاءة ساحرة لصور لا تُنسى."} },
    { id:"entree", status:"prep", page:"entree-maries.html", icon:"✦",
      name:{fr:"Entrée des mariés", ar:"مدخل العرسان"},
      short:{fr:"Fumée, étincelles et lumières : une entrée digne d’un film.",
             ar:"دخان وشرارات وأضواء: دخلة تليق بفيلم سينمائي."} }
  ]
};
