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

function isEnterKey(event) {
    return (
        event.key === 'Enter' ||
        event.keyCode === 13 ||
        event.which === 13
    );
}

// Name keydown: Enter 鎖定顯示；Shift + Enter 換行；雙擊可改返
const NameInputs = document.querySelectorAll(".ocName, .basic, .basicHeight");
NameInputs.forEach(input => {
    input.addEventListener('keydown', function (event) {
        if (!isEnterKey(event)) return;
        if (event.shiftKey) return;

        if (input.value.trim() !== '') {
            event.preventDefault();

            const currentVal = input.value;
            const prefix = input.placeholder ? `${input.placeholder}: ` : '';

            const textDisplay = document.createElement('span');
            textDisplay.className = 'inline-editable-text';
            textDisplay.innerText = `${prefix}${currentVal} `;
            textDisplay.title = 'Double click to edit';
            textDisplay.style.display = 'block';
            textDisplay.style.margin = '5px 0';
            textDisplay.style.cursor = 'pointer';

            textDisplay.addEventListener('dblclick', function () {
                textDisplay.remove();
                input.value = currentVal;
                input.style.display = '';
                input.focus();
                input.select();
            });

            input.parentNode.insertBefore(textDisplay, input);
            input.style.display = 'none';
        }
    });
});

// information keydown: 按 Enter 新增項目；Shift + Enter 換行；雙擊文字可改返，撳 X 可直接刪走
const ocNameInputs = document.querySelectorAll(".information");
ocNameInputs.forEach(input => {
    let container = input.previousElementSibling;
    if (!container || !container.classList?.contains('popBox')) {
        container = document.createElement('div');
        container.className = 'popBox';
        input.parentNode.insertBefore(container, input);
    }

    input.addEventListener('keydown', function (event) {
        if (!isEnterKey(event)) return;
        if (event.shiftKey) return;

        if (input.value.trim() !== '') {
            event.preventDefault();

            const rawValue = input.value.trim();
            const prefix = input.placeholder ? `${input.placeholder}: ` : '';

            const entryDiv = document.createElement('div');
            entryDiv.className = 'added-item';
            entryDiv.dataset.rawValue = rawValue;
            entryDiv.style.display = 'flex';
            entryDiv.style.alignItems = 'center';
            entryDiv.style.justifyContent = 'space-between';
            entryDiv.style.gap = '12px';
            entryDiv.style.width = '100%';
            entryDiv.style.boxSizing = 'border-box';
            entryDiv.style.margin = '5px 0';

            const labelSpan = document.createElement('span');
            labelSpan.className = 'added-item-text';
            labelSpan.innerText = `${prefix}${rawValue}`;
            labelSpan.style.flex = '1';
            labelSpan.style.minWidth = '0';
            labelSpan.style.wordBreak = 'break-word';
            labelSpan.style.whiteSpace = 'pre-line';
            labelSpan.style.cursor = 'pointer';
            labelSpan.title = 'Double click to edit';

            // 雙擊文字：將原本輸入內容拎返入 input 修改，並移除舊項目
            labelSpan.addEventListener('dblclick', function () {
                const valueToEdit = entryDiv.dataset.rawValue || labelSpan.innerText.replace(/^[^:]+:\s*/, '');
                entryDiv.remove();
                if (container.children.length === 0) {
                    container.style.display = 'none';
                }
                input.value = valueToEdit;
                input.style.display = '';
                input.focus();
                input.select();
            });

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'remove-info-btn';
            removeBtn.innerText = 'X';
            removeBtn.setAttribute('aria-label', 'Delete item');
            removeBtn.style.cursor = 'pointer';

            // 撳 X：直接刪走呢一項
            removeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                entryDiv.remove();
                if (container.children.length === 0) {
                    container.style.display = 'none';
                }
            });

            entryDiv.appendChild(labelSpan);
            entryDiv.appendChild(removeBtn);

            container.appendChild(entryDiv);
            container.style.display = 'flex';
            container.style.flexDirection = 'column';

            input.value = '';
            input.focus();
        }
    });
});

// backstory 獨立 keydown: 單撳 Enter 轉做文字顯示；Shift + Enter 正常換行；雙擊文字可改返
const backstoryInputs = document.querySelectorAll('.backstory, #backstory');
backstoryInputs.forEach(backstoryEl => {
    backstoryEl.addEventListener('keydown', function (event) {
        if (!isEnterKey(event)) return;

        // 撳住 Shift + Enter：正常換行，唔變做文字
        if (event.shiftKey) return;

        const currentValue = backstoryEl.value;
        if (currentValue.trim() === '') return;

        // 單撳 Enter：阻止換行，轉做文字顯示
        event.preventDefault();

        const textDisplay = document.createElement('div');
        textDisplay.className = 'backstory-text-display inline-editable-text';
        textDisplay.innerText = backstoryEl.placeholder
            ? `${backstoryEl.placeholder}: ${currentValue}`
            : currentValue;
        textDisplay.style.whiteSpace = 'pre-line';
        textDisplay.style.cursor = 'pointer';
        textDisplay.style.margin = '5px 0';
        textDisplay.title = 'Double click to edit';

        // 雙擊文字可以改返
        textDisplay.addEventListener('dblclick', function () {
            textDisplay.remove();
            backstoryEl.value = currentValue;
            backstoryEl.style.display = '';
            backstoryEl.focus();
            backstoryEl.select();
        });

        backstoryEl.parentNode.insertBefore(textDisplay, backstoryEl);
        backstoryEl.style.display = 'none';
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
    document.querySelectorAll('.is-printing-colors').forEach(el => el.classList.remove('is-printing-colors'));
    document.querySelectorAll('.print-hide-picker').forEach(el => el.classList.remove('print-hide-picker'));
    isPrinting = false;
});

window.addEventListener('beforeprint', () => {
    const colorBoxes = document.querySelectorAll('.colorBox, .OCcolorbox');
    colorBoxes.forEach(box => box.classList.add('is-printing-colors'));

    const colorInputs = document.querySelectorAll(
        'input[type="color"].ocColor, .colorBox input[type="color"], .OCcolorbox input[type="color"]'
    );

    colorInputs.forEach(picker => {
        picker.classList.add('print-hide-picker');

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

// html file / localStorage
const saveBtn = document.querySelector('.save');

function collectCurrentOC() {
    const firstName = document.getElementById('firstName')?.value.trim() || '';
    const lastName = document.getElementById('lastName')?.value.trim() || '';
    const displayName = [firstName, lastName].filter(Boolean).join(' ') || 'Unnamed OC';

    const items = Array.from(document.querySelectorAll('.added-item'))
        .map(el => {
            const textEl = el.querySelector('.added-item-text');
            if (textEl) {
                return textEl.innerText.trim();
            }
            const clone = el.cloneNode(true);
            clone.querySelectorAll('button, .remove-info-btn, .removeTagBtn').forEach(btn => btn.remove());
            return clone.innerText.trim();
        })
        .filter(text => text && !/^[x×]$/i.test(text));

    const inputs = Array.from(document.querySelectorAll('input'))
        .filter(inp => inp.type !== 'color' && inp.type !== 'file' && inp.value.trim() !== '')
        .map(inp => `${inp.placeholder ? inp.placeholder + ': ' : ''}${inp.value.trim()}`);

    const backstories = [];

    document.querySelectorAll('.backstory-text-display').forEach(el => {
        const raw = (el.innerText || '').trim();
        if (raw) {
            backstories.push(raw);
        }
    });

    document.querySelectorAll('textarea.backstory, textarea#backstory').forEach(ta => {
        const val = ta.value.trim();
        if (val) {
            const prefix = ta.placeholder ? `${ta.placeholder}: ` : 'Backstory: ';
            const formatted = `${prefix}${val}`;
            if (!backstories.includes(formatted)) {
                backstories.push(formatted);
            }
        }
    });

    const tags = Array.from(document.querySelectorAll('.pickedTag')).map(tag => {
        const tagValue = tag.dataset.tag || tag.querySelector('span')?.textContent.trim() || tag.innerText.replace('x', '').trim();

        let dropTitle = '';
        let current = tag.parentElement;

        while (current && current !== document.body) {
            const directTitle = current.querySelector('.dropboxTitle');
            if (directTitle && directTitle.textContent.trim()) {
                dropTitle = directTitle.textContent.trim();
                break;
            }

            let prev = current.previousElementSibling;
            while (prev) {
                if (prev.classList?.contains('dropboxTitle') && prev.textContent.trim()) {
                    dropTitle = prev.textContent.trim();
                    break;
                }
                const prevChildTitle = prev.querySelector?.('.dropboxTitle');
                if (prevChildTitle && prevChildTitle.textContent.trim()) {
                    dropTitle = prevChildTitle.textContent.trim();
                    break;
                }
                prev = prev.previousElementSibling;
            }

            if (dropTitle) break;
            current = current.parentElement;
        }

        const prefix = dropTitle ? dropTitle.replace(/:\s*$/, '') : 'Tag';
        return `${prefix}: ${tagValue}`;
    });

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
    const allDetails = [...items, ...inputs, ...backstories, ...tags];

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

function appendFormattedDetailLine(detailBox, line) {
    const p = document.createElement('p');
    p.className = 'detail-line';

    const colonIndex = line.indexOf(':');
    if (colonIndex !== -1) {
        const labelPart = line.slice(0, colonIndex + 1);
        const valuePart = line.slice(colonIndex + 1);

        const strongEl = document.createElement('strong');
        strongEl.className = 'detail-key';
        strongEl.textContent = labelPart;

        const valueEl = document.createElement('span');
        valueEl.className = 'detail-val';
        valueEl.textContent = valuePart;

        p.appendChild(strongEl);
        p.appendChild(valueEl);
    } else {
        p.textContent = line;
    }

    detailBox.appendChild(p);
}

function renderCharacters(filterText = '') {
    if (!characterList) return;

    const characters = JSON.parse(localStorage.getItem('ocCharacters') || '[]');
    const keyword = filterText.toLowerCase().trim();

    const filtered = characters.filter(oc => {
        const nameMatch = (oc.name || '').toLowerCase().includes(keyword);
        const detailMatch = (oc.details || []).some(d => String(d || '').toLowerCase().includes(keyword));
        const colorMatch = (oc.colors || []).some(c => String(c || '').toLowerCase().includes(keyword));
        const groupMatch = (oc.colorGroups || []).some(
            g => String(g.label || '').toLowerCase().includes(keyword) ||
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
            const strLine = String(line ?? '');
            const match = strLine.match(/^(?:Color\s*\d+:\s*)?(#[0-9a-fA-F]{3,8})$/i);
            if (match) {
                if (groupsToRender.length === 0) {
                    legacyHexes.push(match[1]);
                }
                return;
            }

            appendFormattedDetailLine(detailBox, strLine);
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