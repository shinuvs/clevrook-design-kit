import type { SemanticTokens } from '../semantic';
import { createButtonTokens, type ButtonTokens } from './button';
import { createInputTokens, type InputTokens } from './input';
import { createTextTokens, type TextTokens } from './text';
import { createIconTokens, type IconTokens } from './icon';
import { createCheckboxTokens, type CheckboxTokens } from './checkbox';
import { createSwitchTokens, type SwitchTokens } from './switch';
import { createLabelTokens, type LabelTokens } from './label';
import { createFormFieldTokens, type FormFieldTokens } from './formField';
import { createTextAreaTokens, type TextAreaTokens } from './textarea';
import { createSelectTokens, type SelectTokens } from './select';
import { createRadioTokens, type RadioTokens } from './radio';
import { createLinkTokens, type LinkTokens } from './link';
import { createAlertTokens, type AlertTokens } from './alert';
import { createSpinnerTokens, type SpinnerTokens } from './spinner';
import { createBadgeTokens, type BadgeTokens } from './badge';
import { createCardTokens, type CardTokens } from './card';
import { createAvatarTokens, type AvatarTokens } from './avatar';
import { createDividerTokens, type DividerTokens } from './divider';
import { createSkeletonTokens, type SkeletonTokens } from './skeleton';
import { createTabsTokens, type TabsTokens } from './tabs';
import { createTooltipTokens, type TooltipTokens } from './tooltip';
import { createModalTokens, type ModalTokens } from './modal';
import { createDrawerTokens, type DrawerTokens } from './drawer';
import { createBreadcrumbTokens, type BreadcrumbTokens } from './breadcrumb';
import { createMenuTokens, type MenuTokens } from './menu';
import { createNavbarTokens, type NavbarTokens } from './navbar';
import { createPaginationTokens, type PaginationTokens } from './pagination';
import { createTableTokens, type TableTokens } from './table';
import { createToastTokens, type ToastTokens } from './toast';
import { createProgressTokens, type ProgressTokens } from './progress';
import { createAccordionTokens, type AccordionTokens } from './accordion';
import { createSearchInputTokens, type SearchInputTokens } from './searchInput';
import { createChipTokens, type ChipTokens } from './chip';
import { createRatingTokens, type RatingTokens } from './rating';
import { createImageCardTokens, type ImageCardTokens } from './imageCard';
import { createEmptyStateTokens, type EmptyStateTokens } from './emptyState';

export interface ComponentTokens {
  button: ButtonTokens;
  input: InputTokens;
  text: TextTokens;
  icon: IconTokens;
  checkbox: CheckboxTokens;
  switch: SwitchTokens;
  label: LabelTokens;
  formField: FormFieldTokens;
  textarea: TextAreaTokens;
  select: SelectTokens;
  radio: RadioTokens;
  link: LinkTokens;
  alert: AlertTokens;
  spinner: SpinnerTokens;
  badge: BadgeTokens;
  card: CardTokens;
  avatar: AvatarTokens;
  divider: DividerTokens;
  skeleton: SkeletonTokens;
  tabs: TabsTokens;
  tooltip: TooltipTokens;
  modal: ModalTokens;
  drawer: DrawerTokens;
  breadcrumb: BreadcrumbTokens;
  menu: MenuTokens;
  navbar: NavbarTokens;
  pagination: PaginationTokens;
  table: TableTokens;
  toast: ToastTokens;
  progress: ProgressTokens;
  accordion: AccordionTokens;
  searchInput: SearchInputTokens;
  chip: ChipTokens;
  rating: RatingTokens;
  imageCard: ImageCardTokens;
  emptyState: EmptyStateTokens;
}

export function createComponentTokens(semantic: SemanticTokens): ComponentTokens {
  return {
    button: createButtonTokens(semantic),
    input: createInputTokens(semantic),
    text: createTextTokens(semantic),
    icon: createIconTokens(semantic),
    checkbox: createCheckboxTokens(semantic),
    switch: createSwitchTokens(semantic),
    label: createLabelTokens(semantic),
    formField: createFormFieldTokens(semantic),
    textarea: createTextAreaTokens(semantic),
    select: createSelectTokens(semantic),
    radio: createRadioTokens(semantic),
    link: createLinkTokens(semantic),
    alert: createAlertTokens(semantic),
    spinner: createSpinnerTokens(semantic),
    badge: createBadgeTokens(semantic),
    card: createCardTokens(semantic),
    avatar: createAvatarTokens(semantic),
    divider: createDividerTokens(semantic),
    skeleton: createSkeletonTokens(semantic),
    tabs: createTabsTokens(semantic),
    tooltip: createTooltipTokens(semantic),
    modal: createModalTokens(semantic),
    drawer: createDrawerTokens(semantic),
    breadcrumb: createBreadcrumbTokens(semantic),
    menu: createMenuTokens(semantic),
    navbar: createNavbarTokens(semantic),
    pagination: createPaginationTokens(semantic),
    table: createTableTokens(semantic),
    toast: createToastTokens(semantic),
    progress: createProgressTokens(semantic),
    accordion: createAccordionTokens(semantic),
    searchInput: createSearchInputTokens(semantic),
    chip: createChipTokens(semantic),
    rating: createRatingTokens(semantic),
    imageCard: createImageCardTokens(semantic),
    emptyState: createEmptyStateTokens(semantic),
  };
}

export { createButtonTokens, type ButtonTokens, type ButtonVariantTokens } from './button';
export { createInputTokens, type InputTokens } from './input';
export { createTextTokens, type TextTokens } from './text';
export { createIconTokens, type IconTokens } from './icon';
export { createCheckboxTokens, type CheckboxTokens } from './checkbox';
export { createSwitchTokens, type SwitchTokens } from './switch';
export { createLabelTokens, type LabelTokens } from './label';
export { createFormFieldTokens, type FormFieldTokens } from './formField';
export { createTextAreaTokens, type TextAreaTokens } from './textarea';
export { createSelectTokens, type SelectTokens } from './select';
export { createRadioTokens, type RadioTokens } from './radio';
export { createLinkTokens, type LinkTokens } from './link';
export { createAlertTokens, type AlertTokens, type AlertVariant } from './alert';
export { createSpinnerTokens, type SpinnerTokens } from './spinner';
export { createBadgeTokens, type BadgeTokens, type BadgeVariant } from './badge';
export { createCardTokens, type CardTokens } from './card';
export { createAvatarTokens, type AvatarTokens } from './avatar';
export { createDividerTokens, type DividerTokens } from './divider';
export { createSkeletonTokens, type SkeletonTokens } from './skeleton';
export { createTabsTokens, type TabsTokens } from './tabs';
export { createTooltipTokens, type TooltipTokens } from './tooltip';
export { createModalTokens, type ModalTokens } from './modal';
export { createDrawerTokens, type DrawerTokens } from './drawer';
export { createBreadcrumbTokens, type BreadcrumbTokens } from './breadcrumb';
export { createMenuTokens, type MenuTokens } from './menu';
export { createNavbarTokens, type NavbarTokens } from './navbar';
export { createPaginationTokens, type PaginationTokens } from './pagination';
export { createTableTokens, type TableTokens } from './table';
export { createToastTokens, type ToastTokens, type ToastVariant } from './toast';
export { createProgressTokens, type ProgressTokens } from './progress';
export { createAccordionTokens, type AccordionTokens } from './accordion';
export { createSearchInputTokens, type SearchInputTokens } from './searchInput';
export { createChipTokens, type ChipTokens } from './chip';
export { createRatingTokens, type RatingTokens } from './rating';
export { createImageCardTokens, type ImageCardTokens } from './imageCard';
export { createEmptyStateTokens, type EmptyStateTokens } from './emptyState';
