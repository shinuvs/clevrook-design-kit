import type { PrimitiveTokens } from '../types';
import type { ThemeMode } from '../types';

export interface InteractiveColorStates {
  default: string;
  hover: string;
  pressed: string;
  disabled: string;
  focus: string;
}

export interface SemanticColors {
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
  };
  surface: {
    default: string;
    raised: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
    link: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
    focus: string;
  };
  action: {
    primary: InteractiveColorStates;
    secondary: InteractiveColorStates;
    danger: InteractiveColorStates;
  };
  status: {
    success: { background: string; text: string; border: string };
    warning: { background: string; text: string; border: string };
    error: { background: string; text: string; border: string };
    info: { background: string; text: string; border: string };
  };
  focus: {
    ring: string;
    ringOffset: string;
  };
  icon: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
  };
}

function createInteractiveStates(
  defaultColor: string,
  hoverColor: string,
  pressedColor: string,
  disabledColor: string,
  focusColor: string,
): InteractiveColorStates {
  return {
    default: defaultColor,
    hover: hoverColor,
    pressed: pressedColor,
    disabled: disabledColor,
    focus: focusColor,
  };
}

export function createSemanticColors(
  primitives: PrimitiveTokens,
  mode: ThemeMode,
): SemanticColors {
  const { colors: c } = primitives;

  if (mode === 'light') {
    return {
      background: {
        primary: c.white,
        secondary: c.brand[50],
        tertiary: c.neutral[100],
        inverse: c.neutral[900],
      },
      surface: {
        default: c.white,
        raised: c.white,
        overlay: 'rgba(0, 0, 0, 0.5)',
      },
      text: {
        primary: c.neutral[900],
        secondary: c.neutral[600],
        tertiary: c.neutral[400],
        inverse: c.white,
        disabled: c.neutral[300],
        link: c.brand[600],
      },
      border: {
        default: c.neutral[200],
        subtle: c.neutral[100],
        strong: c.neutral[300],
        focus: c.brand[500],
      },
      action: {
        primary: createInteractiveStates(
          c.brand[600],
          c.brand[700],
          c.brand[800],
          c.neutral[200],
          c.brand[500],
        ),
        secondary: createInteractiveStates(
          c.neutral[100],
          c.neutral[200],
          c.neutral[300],
          c.neutral[100],
          c.brand[500],
        ),
        danger: createInteractiveStates(
          c.error[600],
          c.error[700],
          c.error[800],
          c.neutral[200],
          c.error[500],
        ),
      },
      status: {
        success: {
          background: c.success[50],
          text: c.success[700],
          border: c.success[200],
        },
        warning: {
          background: c.warning[50],
          text: c.warning[700],
          border: c.warning[200],
        },
        error: {
          background: c.error[50],
          text: c.error[700],
          border: c.error[200],
        },
        info: {
          background: c.info[50],
          text: c.info[700],
          border: c.info[200],
        },
      },
      focus: {
        ring: c.brand[500],
        ringOffset: c.white,
      },
      icon: {
        primary: c.neutral[900],
        secondary: c.neutral[500],
        tertiary: c.neutral[400],
        inverse: c.white,
        disabled: c.neutral[300],
      },
    };
  }

  return {
    background: {
      primary: c.neutral[950],
      secondary: c.neutral[900],
      tertiary: c.neutral[800],
      inverse: c.white,
    },
    surface: {
      default: c.neutral[900],
      raised: c.neutral[800],
      overlay: 'rgba(0, 0, 0, 0.7)',
    },
    text: {
      primary: c.neutral[50],
      secondary: c.neutral[300],
      tertiary: c.neutral[400],
      inverse: c.neutral[900],
      disabled: c.neutral[600],
      link: c.brand[400],
    },
    border: {
      default: c.neutral[700],
      subtle: c.neutral[800],
      strong: c.neutral[600],
      focus: c.brand[400],
    },
    action: {
      primary: createInteractiveStates(
        c.brand[500],
        c.brand[400],
        c.brand[300],
        c.neutral[700],
        c.brand[400],
      ),
      secondary: createInteractiveStates(
        c.neutral[800],
        c.neutral[700],
        c.neutral[600],
        c.neutral[800],
        c.brand[400],
      ),
      danger: createInteractiveStates(
        c.error[500],
        c.error[400],
        c.error[300],
        c.neutral[700],
        c.error[400],
      ),
    },
    status: {
      success: {
        background: c.success[900],
        text: c.success[300],
        border: c.success[700],
      },
      warning: {
        background: c.warning[900],
        text: c.warning[300],
        border: c.warning[700],
      },
      error: {
        background: c.error[900],
        text: c.error[300],
        border: c.error[700],
      },
      info: {
        background: c.info[900],
        text: c.info[300],
        border: c.info[700],
      },
    },
    focus: {
      ring: c.brand[400],
      ringOffset: c.neutral[950],
    },
    icon: {
      primary: c.neutral[50],
      secondary: c.neutral[400],
      tertiary: c.neutral[500],
      inverse: c.neutral[900],
      disabled: c.neutral[600],
    },
  };
}
