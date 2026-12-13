console.log('script.js loaded!');

// side nav
function OpensideNav() {
    const nav = document.getElementById("sideNavJ");
    if (nav) nav.style.width = "250px";
}

function closeNav() {
    const nav = document.getElementById("sideNavJ");
    if (nav) nav.style.width = "0";
}

// color box: 監聽 input / change 事件，真正揀色後將 data-picked 設為 "true"
window.addEventListener('load', () => {
    const colorPickers = document.querySelectorAll('input[type="color"]');
    if (colorPickers.length === 0) return;

    colorPickers.forEach((picker) => {
        if (!picker.dataset.picked) {
            picker.dataset.picked = 'false';
        }

        const markPicked = () => {
            picker.dataset.picked = 'true';
        };

        picker.addEventListener('input', markPicked);
        picker.addEventListener('change', markPicked);
    });
});

// img
document.querySelectorAll(".oc-upload-box").forEach((box) => {
    const input = box.querySelector(".oc-img-input");
    const gallery = box.querySelector(".oc-img-gallery");
    if (!input || !gallery) return;

    input.addEventListener("change", function () {
        const files = Array.from(this.files);

        files.forEach((file) => {
            const reader = new FileReader();

            reader.onload = function (e) {
                const img = document.createElement("img");
                img.src = e.target.result;
                img.title = "Click to remove";

                img.addEventListener("click", () => {
                    img.remove();
                });

                gallery.appendChild(img);
            };

            reader.readAsDataURL(file);
        });

        this.value = "";
    });
});

// Name keydown
const NameInputs = document.querySelectorAll(".ocName, .basic, .basicHeight");
NameInputs.forEach(input => {
    input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && input.value.trim() !== '') {
            const textDisplay = document.createElement('span');
            textDisplay.innerText = `${input.placeholder}: ${input.value} `;
            textDisplay.addEventListener('dblclick', function () {
                textDisplay.remove();
                input.value = '';
                input.style.display = '';
                input.focus();
            });
            textDisplay.style.display = 'block';
            textDisplay.style.margin = '5px 0';
            input.parentNode.insertBefore(textDisplay, input);
            input.style.display = 'none';
        }
    });
});

// information keydown
const ocNameInputs = document.querySelectorAll(".information");
ocNameInputs.forEach(input => {
    const container = document.createElement('div');
    container.className = 'popBox';
    input.parentNode.insertBefore(container, input);

    input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && input.value.trim() !== '') {
            event.preventDefault();

            const entryDiv = document.createElement('div');
            entryDiv.className = 'added-item';
            entryDiv.innerText = `${input.placeholder}: ${input.value.trim()}`;
            entryDiv.style.margin = '5px 0';
            entryDiv.style.cursor = 'pointer';
            entryDiv.title = 'Double click to remove';

            entryDiv.addEventListener('dblclick', function () {
                entryDiv.remove();
                if (container.children.length === 0) {
                    container.style.display = 'none';
                }
            });

            container.appendChild(entryDiv);
            container.style.display = 'flex';

            input.value = '';
            input.focus();
        }
    });
});

// select tag
console.log('dropbox count:', document.querySelectorAll('.dropbox').length);

window.addEventListener('load', () => {
    document.querySelectorAll('.dropbox').forEach((dropbox) => {
        const picker = dropbox.querySelector('.dropboxPicker');
        const selectedBox = dropbox.parentElement
            ? dropbox.parentElement.querySelector('.selectedTag')
            : null;
        const buttons = dropbox.querySelectorAll('.tagOption');
        const isSingleSelect = dropbox.dataset.single === 'true';

        if (!picker || !selectedBox) return;

        function restoreOptionBtn(tagValue) {
            const matchingBtn = Array.from(buttons).find(
                (btn) => ((btn.dataset.tag || btn.textContent || '').trim() === tagValue)
            );
            if (matchingBtn) {
                matchingBtn.style.display = '';
            }
        }

        buttons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const tagValue = (btn.dataset.tag || btn.textContent || '').trim();
                if (!tagValue) return;

                if (isSingleSelect) {
                    selectedBox.querySelectorAll('.pickedTag').forEach((existingTag) => {
                        restoreOptionBtn(existingTag.dataset.tag);
                        existingTag.remove();
                    });
                } else {
                    const alreadyPicked = Array.from(selectedBox.querySelectorAll('.pickedTag'))
                        .some((item) => item.dataset.tag === tagValue);
                    if (alreadyPicked) return;
                }

                const tagEl = document.createElement('span');
                tagEl.className = 'pickedTag';
                tagEl.dataset.tag = tagValue;

                const label = document.createElement('span');
                label.textContent = tagValue;

                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'removeTagBtn';
                removeBtn.setAttribute('aria-label', `Remove ${tagValue}`);
                removeBtn.textContent = 'x';

                tagEl.appendChild(label);
                tagEl.appendChild(removeBtn);
                selectedBox.appendChild(tagEl);

                btn.style.display = 'none';
            });
        });

        selectedBox.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.removeTagBtn');
            if (!removeBtn) return;

            const tagEl = removeBtn.closest('.pickedTag');
            if (!tagEl) return;

            const tagValue = tagEl.dataset.tag;
            tagEl.remove();
            restoreOptionBtn(tagValue);
        });
    });
});

// pdf file
const expoBtn = document.querySelector('.expo');
let isPrinting = false;

function cleanupPrintUnits() {
    document.querySelectorAll('.print-unit').forEach(span => span.remove());
    document.querySelectorAll('.print-swatch').forEach(s => s.remove());
}

if (expoBtn) {
    expoBtn.addEventListener('click', () => {
        cleanupPrintUnits();

        document.querySelectorAll('select').forEach(select => {
            let span = select.nextElementSibling;
            if (!span || !span.classList.contains('print-unit')) {
                span = document.createElement('span');
                span.className = 'print-unit';
                select.parentNode.insertBefore(span, select.nextSibling);
            }

            const selectedText = select.options[select.selectedIndex]?.text || select.value;
            span.innerText = selectedText;
        });

        window.print();

        setTimeout(() => {
            isPrinting = false;
        }, 500);
    });
}

window.addEventListener('afterprint', () => {
    cleanupPrintUnits();
    isPrinting = false;
});

window.addEventListener('beforeprint', () => {
    const colorInputs = document.querySelectorAll(
        'input[type="color"].ocColor, .colorBox input[type="color"], .OCcolorbox input[type="color"]'
    );

    colorInputs.forEach(picker => {
        if (picker.dataset.picked !== 'true') return;

        const next = picker.nextElementSibling;
        if (next && next.classList.contains('print-swatch')) {
            next.style.backgroundColor = picker.value;
            return;
        }

        const swatch = document.createElement('span');
        swatch.className = 'print-swatch';
        swatch.style.backgroundColor = picker.value;
        picker.insertAdjacentElement('afterend', swatch);
    });
});

// html file & html page (Page A Editor & Page B Saved Characters)
const saveBtn = document.querySelector('.save');

function collectCurrentOC() {
    const firstName = document.getElementById('firstName')?.value.trim() || '';
    const lastName = document.getElementById('lastName')?.value.trim() || '';
    const displayName = [firstName, lastName].filter(Boolean).join(' ') || 'Unnamed OC';

    const items = Array.from(document.querySelectorAll('.added-item'))
        .map(el => el.innerText.trim())
        .filter(Boolean);

    const inputs = Array.from(document.querySelectorAll('input'))
        .filter(inp => inp.type !== 'color' && inp.type !== 'file' && inp.value.trim() !== '')
        .map(inp => `${inp.placeholder ? inp.placeholder + ': ' : ''}${inp.value.trim()}`);

    const tags = Array.from(document.querySelectorAll('.pickedTag'))
        .map(tag => `Tag: ${tag.dataset.tag || tag.innerText.replace('x', '').trim()}`);

    const colorGroups = [];
    const basicLabels = ['skin color', 'hair color', 'eyes color'];

    document.querySelectorAll('.colorBox').forEach((box, idx) => {
        const pickers = Array.from(box.querySelectorAll('input[type="color"]'));
        const label = basicLabels[idx] || `color ${idx + 1}`;
        if (pickers.length > 0) {
            const values = pickers.map(c => (c.dataset.picked === 'true' ? c.value : null));
            colorGroups.push({ label, colors: values });
        }
    });

    const ocColorInputs = Array.from(document.querySelectorAll('.OCcolorbox input[type="color"]'));
    if (ocColorInputs.length > 0) {
        colorGroups.push({
            label: 'Character Color',
            colors: ocColorInputs.map(c => (c.dataset.picked === 'true' ? c.value : null))
        });
    }

    const colors = colorGroups.flatMap(g => g.colors).filter(Boolean);
    const allDetails = [...items, ...inputs, ...tags];

    return {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        name: displayName,
        details: allDetails,
        colorGroups: colorGroups,
        colors: colors,
        savedAt: new Date().toLocaleString()
    };
}

function showSavedMessage(message = 'Character saved!') {
    let toast = document.querySelector('.save-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'save-toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

if (saveBtn) {
    saveBtn.addEventListener('click', () => {
        const ocData = collectCurrentOC();

        const existing = JSON.parse(localStorage.getItem('ocCharacters') || '[]');
        existing.push(ocData);
        localStorage.setItem('ocCharacters', JSON.stringify(existing));

        showSavedMessage(`"${ocData.name}" has been saved!`);
    });
}

const searchInput = document.getElementById('searchInput');
const characterList = document.getElementById('characterList');

function deleteCharacter(id, name = 'this character') {
    const confirmed = confirm(`Are you sure you want to delete "${name}"?`);
    if (!confirmed) return;

    const characters = JSON.parse(localStorage.getItem('ocCharacters') || '[]');
    const updated = characters.filter(oc => String(oc.id) !== String(id));
    localStorage.setItem('ocCharacters', JSON.stringify(updated));

    renderCharacters(searchInput ? searchInput.value : '');
}

function splitLegacyColorsIntoGroups(hexes) {
    const groups = [];
    const presets = [
        { label: 'skin color', count: 3 },
        { label: 'hair color', count: 3 },
        { label: 'eyes color', count: 3 }
    ];

    let cursor = 0;
    presets.forEach(preset => {
        const slice = hexes.slice(cursor, cursor + preset.count);
        if (slice.length > 0) {
            groups.push({ label: preset.label, colors: slice });
            cursor += slice.length;
        }
    });

    const remaining = hexes.slice(cursor);
    if (remaining.length > 0) {
        groups.push({ label: 'Character Color', colors: remaining });
    }

    return groups;
}

function renderCharacters(filterText = '') {
    if (!characterList) return;

    const characters = JSON.parse(localStorage.getItem('ocCharacters') || '[]');
    const keyword = filterText.toLowerCase().trim();

    const filtered = characters.filter(oc => {
        const nameMatch = (oc.name || '').toLowerCase().includes(keyword);
        const detailMatch = (oc.details || []).some(d => d.toLowerCase().includes(keyword));
        const colorMatch = (oc.colors || []).some(c => String(c || '').toLowerCase().includes(keyword));
        const groupMatch = (oc.colorGroups || []).some(
            g => g.label.toLowerCase().includes(keyword) ||
                (g.colors || []).some(c => String(c || '').toLowerCase().includes(keyword))
        );
        return nameMatch || detailMatch || colorMatch || groupMatch;
    });

    characterList.innerHTML = '';

    if (filtered.length === 0) {
        characterList.innerHTML = '<p class="empty-msg">No characters found.</p>';
        return;
    }

    filtered.forEach(oc => {
        const card = document.createElement('div');
        card.className = 'char-card';

        const header = document.createElement('div');
        header.className = 'char-header';

        const nameTitle = document.createElement('h3');
        nameTitle.className = 'char-name';
        nameTitle.innerText = oc.name;
        nameTitle.style.cursor = 'pointer';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-char-btn';
        deleteBtn.innerText = 'Delete';

        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteCharacter(oc.id, oc.name);
        });

        header.appendChild(nameTitle);
        header.appendChild(deleteBtn);

        const detailBox = document.createElement('div');
        detailBox.className = 'char-details';
        detailBox.style.display = 'none';

        const groupsToRender = [];

        if (Array.isArray(oc.colorGroups) && oc.colorGroups.length > 0) {
            oc.colorGroups.forEach(g => groupsToRender.push(g));
        }

        const legacyHexes = [];
        if (groupsToRender.length === 0 && Array.isArray(oc.colors)) {
            legacyHexes.push(...oc.colors);
        }

        (oc.details || []).forEach(line => {
            const match = line.match(/^(?:Color\s*\d+:\s*)?(#[0-9a-fA-F]{3,8})$/i);
            if (match) {
                if (groupsToRender.length === 0) {
                    legacyHexes.push(match[1]);
                }
                return;
            }

            const p = document.createElement('p');
            p.className = 'detail-line';
            p.innerText = line;
            detailBox.appendChild(p);
        });

        if (groupsToRender.length === 0 && legacyHexes.length > 0) {
            groupsToRender.push(...splitLegacyColorsIntoGroups(legacyHexes));
        }

        if (groupsToRender.length > 0) {
            const colorSection = document.createElement('div');
            colorSection.className = 'detail-colors-section';
            colorSection.style.marginTop = '10px';

            groupsToRender.forEach(group => {
                const validColors = (group.colors || []).filter(
                    c => typeof c === 'string' && c.trim() !== '' && c !== 'none'
                );

                // 若某類別全未選擇，唔顯示該行文字及色塊
                if (validColors.length === 0) return;

                const row = document.createElement('div');
                row.className = 'color-row';
                row.style.display = 'flex';
                row.style.flexDirection = 'row';
                row.style.alignItems = 'center';
                row.style.flexWrap = 'wrap';
                row.style.gap = '10px';
                row.style.marginBottom = '10px';

                const labelSpan = document.createElement('span');
                labelSpan.className = 'color-label';
                labelSpan.innerText = group.label;
                labelSpan.style.minWidth = '110px';

                const swatchesWrap = document.createElement('div');
                swatchesWrap.className = 'detail-colors';
                swatchesWrap.style.display = 'flex';
                swatchesWrap.style.flexWrap = 'wrap';
                swatchesWrap.style.gap = '8px';

                validColors.forEach(hex => {
                    const swatch = document.createElement('span');
                    swatch.className = 'color-swatch';
                    swatch.style.display = 'inline-block';
                    swatch.style.width = '36px';
                    swatch.style.height = '36px';
                    swatch.style.borderRadius = '6px';
                    swatch.style.backgroundColor = hex;
                    swatch.title = hex;
                    swatchesWrap.appendChild(swatch);
                });

                row.appendChild(labelSpan);
                row.appendChild(swatchesWrap);
                colorSection.appendChild(row);
            });

            if (colorSection.children.length > 0) {
                detailBox.appendChild(colorSection);
            }
        }

        nameTitle.addEventListener('click', () => {
            detailBox.style.display = detailBox.style.display === 'none' ? 'block' : 'none';
        });

        card.appendChild(header);
        card.appendChild(detailBox);
        characterList.appendChild(card);
    });
}

if (searchInput) {
    searchInput.addEventListener('input', () => {
        renderCharacters(searchInput.value);
    });
}

renderCharacters();