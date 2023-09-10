import React from 'react'

const Legal_Notice = () => {
  return (
    <div className='text-white flex flex-col py-6
                    xl:flex-col gap-2 h-full text-lg'>
      <div className='font-bold gap-2 text-3xl pb-3'>Mentions Légales </div>

      <div>
        <p>Nom de l'entreprise : Bicolor / O’Clock </p>
        <p> Adresse du siège social : Le monde entier </p>
        <p> Capital social : 1 milliards de Baht </p>
        <p> Directeur de la publication : Damien et Thomas de chez O’Clock </p>
        <p> Hébergeur du site web : Ecole O’Clock serveur cloud </p>
        <p> Site de l'hébergeur : oclock.io </p>
      </div>

      <div className='font-bold gap-2 text-xl'>Propriété intellectuelle :</div>
      <p>  Tous les contenus présents sur ce site, incluant, mais sans s'y limiter, les textes, graphiques, logos, images, vidéos, clips audio, téléchargements numériques, et données collectées, sont la propriété exclusive de Bicolor ou de ses partenaires, et sont protégés par les lois nationales et internationales sur le droit d'auteur.</p>

      <div className='font-bold gap-2 text-xl'>Protection des données personnelles :</div>
      <p>Les données des utilisateurs sont stockées en base de données, les mot de passe sont systématiquement hachés et non visibles pour les administrateurs du site.</p>

      <div className='font-bold gap-2 text-xl'>Cookies :</div>
      <p>Nous stockons uniquement quel utilisateur est connecté en cookies afin de renvoyer un token pour qu’il puisse accéder aux différentes pages en fonction de son rôle.</p>

      <div className='font-bold gap-2 text-xl'>Responsabilité :</div>
      <p>Bicolor s'efforce de fournir des informations précises et complètes sur son site Web. Cependant, Bicolor ne peut garantir l'exactitude ou l'exhaustivité de ces informations. Bicolor décline toute responsabilité pour les erreurs ou omissions dans les informations fournies sur son site Web.
        Les utilisateurs sont invités à vérifier l'exactitude des informations fournies sur le site Web de Bicolor avant de les utiliser. Bicolor ne peut être tenu responsable des dommages ou pertes résultant de l'utilisation de ces informations.
      </p>

      <div className='font-bold gap-2 text-xl'>Loi applicable :</div>
      <p>Ces mentions légales sont régies et interprétées conformément aux lois en vigueur en France, et tout litige relatif à ces mentions légales sera soumis à la juridiction exclusive des tribunaux de la ville de Paris.</p>

      <p> Date de la dernière mise à jour : 11 septembre 2023 </p>

      <p>  Pour toute question ou réclamation, veuillez nous contacter à l'adresse email bicolor@bicolor.com.</p>

    </div>
  )
}

export default Legal_Notice;