// The card each tabs card is showing (tabs card id -> card id), kept by TabsCard.vue, so that while customizing the
// dashboard can offer that card's options from the tabs card's own buttons.
import { reactive } from 'vue';
export const tabsActive = reactive({});
