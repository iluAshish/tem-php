<?php component_script('js/whatsapp.js'); ?>
<div class="hero-art">
  <div class="phone-glow" aria-hidden="true"></div>
  <div class="tilt">
    <div class="phone neon" role="region" aria-label="Chat with Mighty Warners on WhatsApp">
      <div class="screen">
        <div class="island" aria-hidden="true"></div>
        <div class="sbar-ph" aria-hidden="true">
          <span id="phTime">9:41</span
          ><span class="sig"
            ><svg viewBox="0 0 18 12">
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="5" y="5" width="3" height="7" rx="1" />
              <rect x="10" y="2" width="3" height="10" rx="1" />
              <rect x="15" y="0" width="3" height="12" rx="1" /></svg
            ><svg viewBox="0 0 26 12">
              <rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" />
              <rect x="2" y="2" width="16" height="8" rx="2" />
              <rect x="23.5" y="4" width="2" height="4" rx="1" /></svg
          ></span>
        </div>
        <div class="wa-head">
          <button type="button" class="back" id="waBack" aria-label="Close chat">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M15 5l-7 7 7 7"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <span class="av"><img src="img/mark.png" alt="" /></span>
          <div class="who-ph">
            <b
              ><span class="nm">Mighty Warners</span
              ><svg viewBox="0 0 24 24" aria-label="verified">
                <path
                  d="M12 2l2.4 2.1 3.2-.4.9 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.9 3.1-3.2-.4L12 22l-2.4-2.1-3.2.4-.9-3.1-2.8-1.6 1.2-3-1.2-3 2.8-1.6.9-3.1 3.2.4z"
                  fill="#00a884"
                />
                <path
                  d="M8 12.5l2.6 2.5L16 9.5"
                  fill="none"
                  stroke="#fff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg></b
            ><small id="waStatus">online</small>
          </div>
          <a
            class="ic"
            id="waVideo"
            href="#"
            target="_blank"
            rel="noopener"
            aria-label="WhatsApp video call"
            title="Video call"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="2"
                y="6"
                width="13"
                height="12"
                rx="3"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              />
              <path
                d="M15 10l6-3v10l-6-3"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
              /></svg
          ></a>
          <a
            class="ic"
            id="waVoice"
            href="#"
            target="_blank"
            rel="noopener"
            aria-label="WhatsApp voice call"
            title="Voice call"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
              /></svg
          ></a>
        </div>
        <div class="wa-chat" id="waChat" aria-live="polite">
          <div class="day">Today</div>
          <div class="enc">🔒 Messages are end-to-end encrypted.</div>
        </div>
        <div class="wa-call" id="waCall" hidden>
          <small id="callType">WhatsApp voice call</small>
          <b>Mighty Warners</b>
          <span id="callState">Connecting…</span>
          <div class="call-av"><img src="img/mark.png" alt="" /></div>
          <button type="button" class="end" id="callEnd" aria-label="Close">
            <svg viewBox="0 0 24 24">
              <path
                d="M3 15.5c5-4.7 13-4.7 18 0l-2.3 2.6-3.6-1.6v-2.6a12 12 0 0 0-6.2 0v2.6l-3.6 1.6z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
        <form class="wa-input" id="waForm">
          <label class="field"
            ><span class="visually-hidden">Type your message</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6" />
              <circle cx="9" cy="10" r="1.2" fill="currentColor" />
              <circle cx="15" cy="10" r="1.2" fill="currentColor" />
              <path
                d="M8 14.5a4.5 4.5 0 0 0 8 0"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
            <input
              id="waMsg"
              type="text"
              placeholder="Message"
              autocomplete="off"
              maxlength="500"
            />
          </label>
          <a
            class="send"
            id="waSend"
            href="#"
            target="_blank"
            rel="noopener"
            aria-label="Send on WhatsApp"
            ><svg viewBox="0 0 24 24">
              <path
                d="M3.4 20.4l17.4-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.9.9 0 0 0-1.3 1L4 11l9 1-9 1-1.9 6.4a.9.9 0 0 0 1.3 1z"
                fill="currentColor"
              /></svg
          ></a>
        </form>
      </div>
    </div>
  </div>
  <p class="ph-hint desk"> Type a message and tap send, or tap call — it opens WhatsApp. </p>
  <p class="ph-hint tap-open">Tap the phone to open the chat full screen.</p>
</div>
