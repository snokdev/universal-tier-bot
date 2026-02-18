# High Test Verification Panel Setup

## Overview
Created a complete high test verification system for your Discord bot that allows players to request high-tier verification through a dropdown menu that creates private tickets in specific categories.

## What Was Created

### 1. **New Command: `/hightest`**
- **Location:** `src/commands/hightest.js`
- **Access:** Admin only (hidden from regular users)
- **Purpose:** Posts the high test verification panel with a dropdown menu
- **Usage:** Run `/hightest` in any channel to post the panel

### 2. **Interactive Panel Features**
- Beautiful embed with title "🔥 High Test Verification"
- Dropdown menu with all 9 gamemodes:
  - 💎 Crystal
  - ⚔️ Sword
  - 🧪 NetPot
  - 🏹 UHC
  - 💠 Dia SMP
  - 🌲 SMP
  - 🪓 Axe
  - 💊 Dia Pot
  - 🔨 Mace

### 3. **Category Mappings**
The following category IDs are configured for ticket creation:
- **crystal** → 1459849014752051375
- **sword** → 1459849136370352230
- **netpot** → 1459849252380348646
- **uhc** → 1459849335390077060
- **dia_smp** → 1459849429199749335
- **smp** → 1459849522556702792
- **axe** → 1459849609596637234
- **dia_pot** → 1459849732330356756
- **mace** → 1459849809321267261

## How It Works

1. **Admin posts the panel:**
   - Admin runs `/hightest` command
   - Panel appears with dropdown menu
   - Admin gets ephemeral confirmation

2. **Player requests verification:**
   - Player selects their gamemode from dropdown
   - Bot creates a private ticket channel in the corresponding category
   - Channel naming format: `hightest-{gamemode}-{username}`

3. **Ticket permissions:**
   - **Player:** Can view, send messages, read history, attach files
   - **Bot:** Can view, send messages, manage the channel
   - **Everyone else:** Cannot view the ticket

4. **Ticket content:**
   - Welcome embed with instructions
   - Player is mentioned
   - Close ticket button (🔒)
   - Asks for: IGN, Region, Proof, Additional info

5. **Closing tickets:**
   - Click the "Close Ticket" button
   - 5-second countdown
   - Channel is automatically deleted
   - Only staff with "Manage Channels" or the ticket creator can close

## Files Modified

1. **Created:** `src/commands/hightest.js`
   - New admin command for posting the panel

2. **Modified:** `src/index.js`
   - Added `HIGH_TEST_CATEGORIES` mapping (lines ~48-58)
   - Added handler for `hightest_select` dropdown (lines ~220-333)
   - Added handler for `close_hightest_ticket` button (lines ~184-201)

## Commands Deployed
✅ Successfully reloaded 13 application commands

## Testing Instructions

1. **Start your bot:**
   ```bash
   node src/index.js
   ```

2. **Post the panel:**
   - Use `/hightest` in any channel
   - The panel will appear with the dropdown menu

3. **Test ticket creation:**
   - Select a gamemode from the dropdown
   - Verify a ticket is created in the correct category
   - Check that permissions are properly set

4. **Test ticket closing:**
   - Click the "Close Ticket" button
   - Verify it closes after 5 seconds

## Features
✅ Admin-only command (hidden trigger)
✅ Beautiful, professional-looking panel
✅ Dropdown menu for gamemode selection
✅ Automatic ticket creation in specific categories
✅ Private tickets with proper permissions
✅ Welcome message with instructions
✅ Close button for ticket management
✅ Permission checks for closing tickets
✅ Console logging for tracking

## Notes
- The panel trigger (`/hightest`) is admin-only, so regular users won't see it
- Each gamemode opens a ticket in its designated category
- Tickets are completely private to the requester and staff
- Staff members with "Manage Channels" permission can close any ticket
- Ticket creators can close their own tickets
