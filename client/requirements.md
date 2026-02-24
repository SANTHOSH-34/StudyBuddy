## Packages
date-fns | Needed for beautiful, human-readable date formatting
clsx | Utility for constructing className strings
tailwind-merge | Utility for merging tailwind classes safely

## Notes
- Tailwind Config - `fontFamily` setup handled implicitly via CSS variables in `index.css`
- Uses TanStack Query for all data fetching and mutations
- Routes map exactly to the provided `@shared/routes` manifest
- Dialogs utilize Radix UI primitive (already installed)
