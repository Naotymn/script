Groupe de ymelet_n 1072546

# Getting started

Ce script setup.sh installe et configure intégralement votre environnement de développement sur une VM Debian propre, sans aucune intervention manuelle.

## LANCER LE SCRIPT
une fois la vm créée, installer git pour pouvoir  lancer le script :

sudo apt update
sudo apt install -y git

Génerer une clé ssh : ssh-keygen -t ed25519 -C ymelet_n@etna-alternance.net

Afficher la clé: cat ~/.ssh/id_ed25519.pub
Copier la clé publique pour la mettre sur git
Tester la connextion : ssh -T git@rendu-git.etna-alternance.net

### Cloner le script
Entrer dans le group: cd group-....
Le rendre executable dans votre terminal : chmod +x setup.sh
Run: ./setup.sh
Pour vérifier les fichiers de config : ls -la ~ | grep -E ".zshrc|.vimrc|.gitconfig"
pour vérifier la configuration de git :

git config --global user.name
git config --global user.email

pour vérifier le zsh : echo $SHELL
pour vérifier les alias : alias
pour vérifier les plugins : ls ~/.oh-my-zsh/custom/plugins/
