# Guide Complet : Déployer Geomansia sur Vercel

## 🎯 Ce que vous allez obtenir
- Site web professionnel avec votre domaine geomansia.elementfx.com
- Formulaires de consultation fonctionnels
- Interface d'administration (/admin)
- Base de données PostgreSQL gratuite
- Hébergement 100% gratuit

---

## 📁 ÉTAPE 1 : Télécharger les fichiers depuis Replit

### Sur Replit :
1. **Cliquez sur les trois points** (...) à côté du nom du projet
2. **Sélectionnez "Download as ZIP"**
3. **Enregistrez** le fichier zip sur votre ordinateur
4. **Décompressez** le fichier zip

---

## 🔧 ÉTAPE 2 : Préparer votre compte Vercel

### 2.1 Créer un compte
1. **Allez sur** [vercel.com](https://vercel.com)
2. **Cliquez sur "Sign Up"**
3. **Choisissez "Continue with GitHub"** (recommandé)
4. **Créez un compte GitHub** si vous n'en avez pas
5. **Autorisez Vercel** à accéder à GitHub

### 2.2 Créer un repository GitHub
1. **Allez sur** [github.com](https://github.com)
2. **Cliquez sur "New repository"** (bouton vert)
3. **Nom du repository :** `geomansia-website`
4. **Cochez "Public"**
5. **Cliquez "Create repository"**

---

## 📤 ÉTAPE 3 : Uploader votre code sur GitHub

### 3.1 Uploader les fichiers
1. **Sur votre nouveau repository GitHub**
2. **Cliquez sur "uploading an existing file"**
3. **Glissez-déposez TOUS les fichiers** du zip décompressé
4. **Message de commit :** "Initial commit - Geomansia website"
5. **Cliquez "Commit changes"**

---

## 🚀 ÉTAPE 4 : Déployer sur Vercel

### 4.1 Importer votre projet
1. **Retournez sur** [vercel.com](https://vercel.com)
2. **Cliquez sur "New Project"**
3. **Sélectionnez** votre repository `geomansia-website`
4. **Cliquez "Import"**

### 4.2 Configuration du projet
1. **Project Name :** geomansia-website
2. **Framework Preset :** Vite
3. **Root Directory :** `./` (laisser par défaut)
4. **Build Command :** `npm run build`
5. **Output Directory :** `dist`
6. **Install Command :** `npm install`

### 4.3 Variables d'environnement
**⚠️ IMPORTANT :** Vous devez ajouter ces variables :

1. **Cliquez sur "Environment Variables"**
2. **Ajoutez ces variables une par une :**

| Name | Value |
|------|-------|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | *(voir étape 5 pour obtenir cette valeur)* |

3. **Cliquez "Deploy"**

---

## 🗄️ ÉTAPE 5 : Configurer la base de données PostgreSQL

### 5.1 Créer la base de données Vercel
1. **Dans votre tableau de bord Vercel**
2. **Cliquez sur votre projet** geomansia-website
3. **Allez dans l'onglet "Storage"**
4. **Cliquez "Create Database"**
5. **Sélectionnez "Postgres"**
6. **Database Name :** geomansia-db
7. **Cliquez "Create"**

### 5.2 Copier l'URL de la base de données
1. **Cliquez sur votre base de données** créée
2. **Allez dans l'onglet ".env.local"**
3. **Copiez la valeur** de `POSTGRES_URL`

### 5.3 Ajouter l'URL à votre projet
1. **Retournez dans votre projet**
2. **Settings → Environment Variables**
3. **Modifiez** `DATABASE_URL`
4. **Collez** la valeur `POSTGRES_URL` copiée
5. **Save**

### 5.4 Redéployer
1. **Allez dans "Deployments"**
2. **Cliquez sur "Redeploy"** sur le dernier déploiement
3. **Attendez** que le déploiement se termine

---

## 🌐 ÉTAPE 6 : Configurer votre domaine personnalisé

### 6.1 Ajouter votre domaine sur Vercel
1. **Dans votre projet → Settings**
2. **Allez dans "Domains"**
3. **Tapez :** geomansia.elementfx.com
4. **Cliquez "Add"**
5. **Vercel vous donnera des instructions DNS**

### 6.2 Configurer les DNS chez votre registraire
1. **Connectez-vous** à votre compte où vous avez acheté le domaine
2. **Trouvez** la section "DNS" ou "Zone DNS"
3. **Ajoutez** les enregistrements que Vercel vous a donnés :
   - Type : `A` → Nom : `@` → Valeur : `76.76.19.19`
   - Type : `CNAME` → Nom : `www` → Valeur : `cname.vercel-dns.com`
4. **Sauvegardez**

### 6.3 Attendre la propagation
- **Temps d'attente :** 5 minutes à 48 heures
- **Vérification :** Votre site sera accessible sur geomansia.elementfx.com

---

## ✅ ÉTAPE 7 : Tester votre site

### 7.1 Vérifications
1. **Allez sur** https://geomansia.elementfx.com
2. **Testez le formulaire** de consultation
3. **Vérifiez l'interface admin** : /admin
4. **Testez WhatsApp** sur mobile

### 7.2 Si quelque chose ne marche pas
1. **Vérifiez les logs** dans Vercel → Functions
2. **Contactez-moi** avec les erreurs

---

## 🛠️ MAINTENANCE

### Modifier votre site
1. **Modifiez les fichiers** sur GitHub
2. **Vercel redéploie automatiquement**
3. **Changes visibles** en 1-2 minutes

### Voir les demandes de consultation
- **URL :** https://geomansia.elementfx.com/admin
- **Actualisation automatique** toutes les 30 secondes

---

## 📞 SUPPORT

Si vous rencontrez des problèmes :
1. **Vérifiez** que toutes les étapes ont été suivies
2. **Attendez 24h** pour la propagation DNS
3. **Contactez-moi** avec des captures d'écran

**Félicitations ! Votre site professionnel sera bientôt en ligne ! 🎉**