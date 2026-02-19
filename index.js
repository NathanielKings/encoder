// Encoder function (This logic is correct and does not need to change)
function encodeText(text) {
    const keypad = {
        'a': '2', 'b': '22', 'c': '222', 'A': '2*', 'B': '22*', 'C': '222*',
        'd': '3', 'e': '33', 'f': '333', 'D': '3*', 'E': '33*', 'F': '333*',
        'g': '4', 'h': '44', 'i': '444', 'G': '4*', 'H': '44*', 'I': '444*',
        'j': '5', 'k': '55', 'l': '555', 'J': '5*', 'K': '55*', 'L': '555*',
        'm': '6', 'n': '66', 'o': '666', 'M': '6*', 'N': '66*', 'O': '666*',
        'p': '7', 'q': '77', 'r': '777', 's': '7777', 'P': '7*', 'Q': '77*', 'R': '7777*', 'S': '7777*',
        't': '8', 'u': '88', 'v': '888', 'T': '8*', 'U': '88*', 'V': '888*',
        'w': '9', 'x': '99', 'y': '999', 'z': '9999', 'W': '9*', 'X': '99*', 'Y': '999*', 'Z': '9999*',
        ' ': '0'
    };
    let result = '';
    let prevKey = '';
    for (const char of text) {
        if (keypad[char]) {
            const code = keypad[char];
            const currentKey = code[0];
            if (currentKey === prevKey) {
                result += '.';
            }
            result += code;
            prevKey = currentKey;
        } else {
            prevKey = '';
        }
    }
    return result;
}

// NEW, smarter Decoder function
function decodeText(encodedText) {
    const decoderMap = {
        '2': 'a', '22': 'b', '222': 'c', '3': 'd', '33': 'e', '333': 'f',
        '4': 'g', '44': 'h', '444': 'i', '5': 'j', '55': 'k', '555': 'l',
        '6': 'm', '66': 'n', '666': 'o', '7': 'p', '77': 'q', '777': 'r', '7777': 's',
        '8': 't', '88': 'u', '888': 'v', '9': 'w', '99': 'x', '999': 'y', '9999': 'z',
        '2*': 'A', '22*': 'B', '222*': 'C', '3*': 'D', '33*': 'E', '333*': 'F',
        '4*': 'G', '44*': 'H', '444*': 'I', '5*': 'J', '55*': 'K', '555*': 'L',
        '6*': 'M', '66*': 'N', '666*': 'O', '7*': 'P', '77*': 'Q', '777*': 'R', '7777*': 'S',
        '8*': 'T', '88*': 'U', '888*': 'V', '9*': 'W', '99*': 'X', '999*': 'Y', '9999*': 'Z',
        '0': ' '
    };

    let result = '';
    // Process chunks separated by '.'
    const chunks = encodedText.split('.');

    for (const chunk of chunks) {
        let i = 0;
        while (i < chunk.length) {
            // Find the longest possible match from the current position
            let matched = false;
            // Check for matches from longest (5 chars) to shortest (1 char)
            for (let len = 5; len >= 1; len--) {
                if (i + len <= chunk.length) {
                    const sub = chunk.substring(i, i + len);
                    if (decoderMap[sub]) {
                        result += decoderMap[sub];
                        i += len;
                        matched = true;
                        break; // Exit inner loop once match is found
                    }
                }
            }
            if (!matched) {
                // If no valid code is found, mark as unknown and move on
                result += '?';
                i++;
            }
        }
    }
    return result;
}


// UI Logic (This is also correct and does not need to change)
document.addEventListener('DOMContentLoaded', () => {
    let isEncodeMode = true;
    const encodeModeBtn = document.getElementById('encodeMode');
    const decodeModeBtn = document.getElementById('decodeMode');
    const inputLabel = document.getElementById('inputLabel');
    const inputField = document.getElementById('input');
    const outputField = document.getElementById('output');
    const convertBtn = document.getElementById('convertBtn');
    const clearBtn = document.getElementById('clearBtn');

    if (encodeModeBtn) {
        encodeModeBtn.addEventListener('click', () => {
            isEncodeMode = true;
            encodeModeBtn.classList.add('active');
            decodeModeBtn.classList.remove('active');
            inputLabel.textContent = 'Enter text to encode:';
            inputField.placeholder = 'Type your message here...';
            outputField.value = '';
        });
    }

    if (decodeModeBtn) {
        decodeModeBtn.addEventListener('click', () => {
            isEncodeMode = false;
            decodeModeBtn.classList.add('active');
            encodeModeBtn.classList.remove('active');
            inputLabel.textContent = 'Enter codes to decode:';
            inputField.placeholder = 'e.g., 4*88*999*7777*';
            outputField.value = '';
        });
    }

    if (convertBtn) {
        convertBtn.addEventListener('click', () => {
            const input = inputField.value;
            if (!input.trim()) {
                outputField.value = 'Please enter some text or codes!';
                return;
            }
            outputField.value = isEncodeMode ? encodeText(input) : decodeText(input);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            inputField.value = '';
            outputField.value = '';
        });
    }

    if (inputField) {
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                convertBtn.click();
            }
        });
    }
});
