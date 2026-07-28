# Personal Spicetify Setup Guide

A quick reference script and guide for installing and configuring Spicetify CLI on Arch Linux.

## Installation & Setup Script

```bash
# 1. Install Spicetify CLI via AUR
yay -S spicetify-cli

# Alternative: Install via official shell script (if not using AUR)
# curl -fsSL [https://raw.githubusercontent.com/spicetify/cli/main/install.sh](https://raw.githubusercontent.com/spicetify/cli/main/install.sh) | sh

# 2. Grant write permissions to Spotify installation directory
sudo chmod a+wr /opt/spotify
sudo chmod a+wr /opt/spotify/Apps -R

# 3. Configure Spicetify path
spicetify config spotify_path /opt/spotify

# 4. Backup original client files and apply initial patch
spicetify backup apply

# 5. Install Spicetify Marketplace
curl -fsSL [https://raw.githubusercontent.com/spicetify/marketplace/main/resources/install.sh](https://raw.githubusercontent.com/spicetify/marketplace/main/resources/install.sh) | sh

# 6. Enable Marketplace custom app and apply changes
spicetify config custom_apps marketplace
spicetify apply
