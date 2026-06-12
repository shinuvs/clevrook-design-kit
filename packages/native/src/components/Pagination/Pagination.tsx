import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  style?: ViewStyle;
}

function getPageNumbers(page: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

export function Pagination({ page, totalPages, onPageChange, style }: PaginationProps) {
  const { component, semantic } = useTheme();
  const tokens = component.pagination;

  const getButtonStyle = (active: boolean, disabled: boolean) => ({
    width: tokens.size,
    height: tokens.size,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: tokens.radius,
    borderWidth: 1,
    borderColor: active ? tokens.button.active.border : tokens.button.default.border,
    backgroundColor: disabled
      ? tokens.button.disabled.background
      : active
        ? tokens.button.active.background
        : tokens.button.default.background,
    opacity: disabled ? 0.6 : 1,
  });

  return (
    <View
      accessibilityRole="none"
      accessibilityLabel="Pagination"
      style={[{ flexDirection: 'row', gap: tokens.gap, alignItems: 'center' }, style]}
    >
      <Pressable
        accessibilityLabel="Previous page"
        disabled={page <= 1}
        onPress={() => onPageChange(page - 1)}
        style={getButtonStyle(false, page <= 1)}
      >
        <Icon
          name="ChevronLeft"
          size="sm"
          colorValue={page <= 1 ? tokens.button.disabled.text : tokens.button.default.text}
        />
      </Pressable>
      {getPageNumbers(page, totalPages).map((item, index) =>
        item === 'ellipsis' ? (
          <Text
            key={`ellipsis-${index}`}
            style={{
              width: tokens.size,
              textAlign: 'center',
              color: semantic.color.text.tertiary,
            }}
          >
            …
          </Text>
        ) : (
          <Pressable
            key={item}
            accessibilityLabel={`Page ${item}`}
            accessibilityState={{ selected: page === item }}
            onPress={() => onPageChange(item)}
            style={getButtonStyle(page === item, false)}
          >
            <Text
              style={{
                fontFamily: semantic.typography.body.sm.fontFamily,
                fontSize: tokens.fontSize,
                color:
                  page === item ? tokens.button.active.text : tokens.button.default.text,
              }}
            >
              {item}
            </Text>
          </Pressable>
        ),
      )}
      <Pressable
        accessibilityLabel="Next page"
        disabled={page >= totalPages}
        onPress={() => onPageChange(page + 1)}
        style={getButtonStyle(false, page >= totalPages)}
      >
        <Icon
          name="ChevronRight"
          size="sm"
          colorValue={
            page >= totalPages ? tokens.button.disabled.text : tokens.button.default.text
          }
        />
      </Pressable>
    </View>
  );
}
