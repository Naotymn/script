<<<<<<< HEAD
# Naomy Blog Manager

## Project Description
Naomy Blog Manager is a lightweight and user-friendly web application that allows users to manage blog articles directly in their browser.  
The application provides a complete local article management system, including creation, editing, deletion, and categorization.  
All data is stored in the browser using `localStorage`, ensuring fast access and full control without requiring any backend server.

The project includes:
- A homepage presenting the main features
- A page listing all articles
- A form to create new articles
- A modal interface to edit existing articles
- Local storage persistence
- A clean and responsive UI built with Tailwind CSS
- Navigation between pages using React Router


### Technologies
This project uses the following technologies:

- **React** — UI library for building components  
- **TypeScript** — Strong typing for safer and more maintainable code  
- **React Router** — Client-side navigation  
- **Tailwind CSS** — Utility-first CSS framework for styling  
- **Vite** — Fast development environment and build tool  

---

#### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/naomy-blog-manager.git

2. Navigate into the project folder:
cd naomy-blog-manager

3. Install all dependencies:
npm install

4. Run the Project
npm run dev

5. The application will be available at:
http://localhost:5173



##### Author
Naomy, Passionate about modern web development, UI/UX, and building clean, functional applications.
=======
# Groupe de ymelet_n 1072546



## Getting started
ce script setup.sh installe et configure intégralement votre environnement de développement sur une VM Debian propre, sans aucune intervention manuelle.

## LANCER LE SCRIPT
- une fois la vm créée, installer git pour pouvoir  lancer le script :

sudo apt update
sudo apt install -y git 

- Génerer une clé ssh : ssh-keygen -t ed25519 -C ymelet_n@etna-alternance.net
- Afficher la clé: cat ~/.ssh/id_ed25519.pub
- Copier la clé publique pour la mettre sur git 
- Tester la connextion : ssh -T git@rendu-git.etna-alternance.net 
- Cloner le script
- Entrer dans le group: cd group-....
- Le rendre executable dans votre terminal : chmod +x setup.sh
- Run: ./setup.sh
- Pour vérifier les fichiers de config : ls -la ~ | grep -E ".zshrc|.vimrc|.gitconfig"
- pour vérifier la configuration de git : 

git config --global user.name
git config --global user.email

- pour vérifier le zsh : echo $SHELL
- pour vérifier les alias : alias
- pour vérifier les plugins : ls ~/.oh-my-zsh/custom/plugins/



## Add your files

* [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
* [Add files using the command line](https://docs.gitlab.com/topics/git/add_files/#add-files-to-a-git-repository) or push an existing Git repository with the following command:

```
cd setup.sh
git remote add origin https://rendu-git.etna-alternance.net/module-10279/activity-55056/group-1072546.git
git branch -M main
git push -uf origin main
```

## Integrate with your tools

* [Set up project integrations](https://rendu-git.etna-alternance.net/module-10279/activity-55056/group-1072546/-/settings/integrations)

## Collaborate with your team

* [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
* [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
* [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
* [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
* [Set auto-merge](https://docs.gitlab.com/user/project/merge_requests/auto_merge/)

## Test and Deploy

Use the built-in continuous integration in GitLab.

* [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/)
* [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
* [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
* [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
* [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)

***

# Editing this README

When you're ready to make this README your own, just edit this file and use the handy template below (or feel free to structure it however you want - this is just a starting point!). Thanks to [makeareadme.com](https://www.makeareadme.com/) for this template.

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name
Choose a self-explaining name for your project.

## Description
Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges
On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals
Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation
Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support
Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap
If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing
State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.

## License
For open source projects, say how it is licensed.

## Project status
If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
>>>>>>> b1eebd8e93ec8f2168d7957d40f8490107b17e99
