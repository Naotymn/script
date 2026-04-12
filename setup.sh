#!/bin/bash
#inst de pqts
sudo apt update
for cmd in git curl zsh vim curl
do
	if ! command -v "$cmd"
	then
		echo "outils: '$cmd'non intallé"
		echo "installation des outils ..."
		sudo apt install -y "$cmd"
	else
		echo "les outils '$cmd' sont déja installés"
	fi
done

#config de git
nom="ymelet_n"
mail="ymelet_n@etna-alternance.net"
git config --global user.name "$nom"
git config --global user.email "$mail"
export EDITOR=nano #editeur par défaut
git branch -m master main #branche par défaut
ssh-keygen -t ed25519 -C "$mail" #clé ssh

#perso du shell
#zsh déja installé
chsh -s $(which zsh) #zsh, shell par défaut
#config de oh my zsh
if [  -d "$HOME/.oh-my-zsh" ]
then
	echo "oh my zsh est configuré"
else
	echo "oh my zsh n'existe pas.\n telehargement de oh my zsh"
        sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
fi

#ls ~/.oh-my-zsh/themes/ ->pour avoir la liste des themes
#theme choisi dans nano ~/.zshrc, plugins,alias et prompt également

#verifie si plugins 1(autosuggestions) déja installé
ZSH_CUSTOM=${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}

if [ -d "$ZSH_CUSTOM/plugins/zsh-autosuggestions" ]; then
    echo "Plugin zsh-autosuggestions déjà installé"
else
    git clone https://github.com/zsh-users/zsh-autosuggestions $ZSH_CUSTOM/plugins/zsh-autosuggestions
fi
#verigie si le 2eme (highlighting) est installé
if [ -d "$ZSH_CUSTOM/plugins/zsh-syntax-highlighting" ]; then
    echo "Plugin zsh-syntax-highlighting déjà installé"
else
    git clone https://github.com/zsh-users/zsh-syntax-highlighting.git $ZSH_CUSTOM/plugins/zsh-syntax-highlighting
fi

#déploiement des dotfiles/vérifie que chaque dotfiles existe avant de la copier
[ -f "$HOME/.zshrc" ] && echo ".zshrc déjà présent" || cp ./zshrc ~/.zshrc
[ -f "$HOME/.vimrc" ] && echo ".vimrc déjà présent" || cp ./vimrc ~/.vimrc
[ -f "$HOME/.gitconfig" ] && echo ".gitconfig déjà présent" || cp ./gitconfig ~/.gitconfig

