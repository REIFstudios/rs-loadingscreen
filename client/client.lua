-- rs-loading
-- Open-source (MIT)
-- Silent version (no music/audio)
-- Description: Example loading screen for RedM / FiveM servers. 
-- Handles fake progress bar and smooth shutdown animation.

local externalShutdown = false
local isLoaded = false

-- Sends a message to the loading screen NUI
local function sendMessage(message)
    SendLoadingScreenMessage(json.encode(message))
end

-- Shutdown with fade-out animation
local function performShutdown()
    sendMessage({ type = 'prepareShutdown' }) -- triggers fade-out in HTML/JS
    Wait(800) -- wait for animation to complete
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
end

-- Main thread to simulate fake loading progress
CreateThread(function()
    -- Wait for HTML to initialize
    Wait(1500)

    -- Fake progress loop (visual only)
    for i = 1, 100 do
        Wait(120)
        sendMessage({
            type = 'progress',
            value = i
        })
    end

    -- Automatically shutdown after loading finishes
    if not externalShutdown then
        performShutdown()
    end
end)

-- Optional exports and events
-- Allows other scripts to trigger shutdown externally
exports('shutdownLoadingScreen', performShutdown)
RegisterNetEvent('loadingscreen:shutdown', performShutdown)
