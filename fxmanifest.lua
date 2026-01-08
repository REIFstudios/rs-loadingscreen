-- ==================================================
-- rs-loading / SERVER NAME Loading Screen
-- Open-source (MIT)
-- Silent version (no music/audio)
-- Description: Standalone RedM loading screen example.
-- ==================================================

fx_version 'cerulean'
game 'rdr3'

-- Warning for prerelease RedM
rdr3_warning 'I acknowledge that this is a prerelease build of RedM, and I am aware my resources *will* become incompatible once RedM ships.'

author 'REIF_sniffer'
description 'Standalone RedM loading screen - silent version'
version '1.0.0'

-- Loadscreen HTML
loadscreen 'interface/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

-- Client script to manage fake progress / shutdown
client_script 'client/client.lua'

-- Files required for the loadscreen
files {
    'interface/index.html',
    'interface/script.js',
    'interface/style.css',
    'interface/assets/*.png',
    'interface/assets/*.svg',
    'interface/fonts/*.otf',
    'interface/fonts/*.ttf',
    'interface/assets/music.mp3'
}

lua54 'yes'
