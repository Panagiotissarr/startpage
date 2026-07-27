class OverlayButton extends Component { // Assuming 'Component' is available globally or imported

    // The goal is to create an invisible button that, when clicked, toggles the search bar.
    // This component will also handle the global 'T' shortcut for toggling.

    style() {
        return `
            .overlay-button-wrapper {
                position: absolute;
                /* These values are guesswork and will need tuning based on actual layout */
                /* The goal is to precisely overlay the fastlink button */
                /* Assuming the parent of this wrapper has position: relative */
                top: 0;
                left: 0;
                width: 35px; /* Approximate width of the fastlink button */
                height: 32px; /* Approximate height of the widget area */
                z-index: 10; /* On top of status bar widgets, below the search bar itself */
            }
            .overlay-button {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: transparent; /* Invisible */
                border: none;
                padding: 0;
                margin: 0;
                cursor: pointer; /* Indicates clickability */
            }
        `;
    }

    template() {
        return `
            <div class="overlay-button-wrapper">
                <button class="overlay-button"></button>
            </div>
        `;
    }

    setEvents() {
        console.log('OverlayButton: setEvents called.'); // Debug log
        const overlayButton = this.shadow.querySelector('.overlay-button');
        if (overlayButton) {
            overlayButton.onclick = () => {
                console.log('Overlay button clicked.');
                // Attempt to find the Statusbar component instance to call its toggle method.
                // Assumption: Statusbar is a custom element with tag name 'statusbar-component'
                // and its instance is accessible via '.componentInstance' property.
                const statusBarElement = document.querySelector('statusbar-component'); // Target the Statusbar's root DOM element.

                if (statusBarElement && statusBarElement.componentInstance) {
                    console.log('OverlayButton: Statusbar component instance found.');
                    if (typeof statusBarElement.componentInstance.toggleSearchUrlBar === 'function') {
                        statusBarElement.componentInstance.toggleSearchUrlBar();
                        console.log('OverlayButton: Called toggleSearchUrlBar on Statusbar instance.');
                    } else {
                        console.error('OverlayButton: Statusbar component instance found, but toggleSearchUrlBar method is missing.');
                    }
                } else {
                    console.error('OverlayButton: Could not find Statusbar component instance. Search bar cannot be toggled.');
                    console.error('Please ensure Statusbar is registered as a custom element (e.g., <statusbar-component>) and its instance is accessible.');
                }
            };
        } else {
            console.error('OverlayButton: Overlay button element not found.');
        }
    }

    handleGlobalKeyPress(event) {
        // Prefer checking the document active element to determine typing focus
        const active = document.activeElement;
        const isInputFocused = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);

        if (isInputFocused) {
            // Do not interfere if typing in an input field or editable area.
            return;
        }

        // Add shortcut for 'T' to toggle search/URL bar
        if (event.key && event.key.toLowerCase() === 't') {
            console.log('OverlayButton: T key pressed globally, calling toggleSearchUrlBar.'); // Debug log
            // Attempt to find the Statusbar component instance to call its toggle method.
            const statusBarElement = document.querySelector('statusbar-component'); // Target the Statusbar's root DOM element.

            if (statusBarElement && statusBarElement.componentInstance && typeof statusBarElement.componentInstance.toggleSearchUrlBar === 'function') {
                statusBarElement.componentInstance.toggleSearchUrlBar();
                console.log('OverlayButton: Called toggleSearchUrlBar on Statusbar instance via T shortcut.');
                event.preventDefault(); // Prevent default browser behavior for 't'
            } else {
                console.error('OverlayButton: Statusbar instance or toggleSearchUrlBar method not found for T shortcut.');
            }
        }
    }

    connectedCallback() {
        this.render().then(() => {
            this.setEvents();
            // Add global key listener (store bound reference so removal works)
            this._boundGlobalKeyPress = this.handleGlobalKeyPress.bind(this);
            document.addEventListener('keydown', this._boundGlobalKeyPress);
            console.log('OverlayButton: Global keydown listener added.');
        });
    }

    disconnectedCallback() {
        // Remove global key listener when component is removed from DOM
        if (this._boundGlobalKeyPress) {
            document.removeEventListener('keydown', this._boundGlobalKeyPress);
            console.log('OverlayButton: Global keydown listener removed.');
        }
    }
}