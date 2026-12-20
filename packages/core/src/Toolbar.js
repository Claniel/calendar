import {computed, swap, tags} from 'lowrender';
import {keys} from '#lib';
import {Buttons} from './Buttons.js';

let {div, nav} = tags;

export function Toolbar({state}) {
    let {options} = state;
    let sections = computed(() => {
        let sections = {};
        for (let key of ['start', 'center', 'end']) {
            sections[key] = options.headerToolbar[key]?.split(' ').filter(Boolean)
                .map(group => group.split(',').filter(Boolean)) ?? [];
        }
        return sections;
    });

    return nav({class: () => options.theme.toolbar},
        swap(() => sections.value, sections => keys(sections).map(key =>
            div({class: `ec-${key}`}, sections[key].map(buttons => buttons.length > 1
                ? div({class: () => options.theme.buttonGroup}, Buttons({state, buttons}))
                : Buttons({state, buttons})
            ))
        ))
    );
}
