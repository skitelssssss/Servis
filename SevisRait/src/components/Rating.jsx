// RatingSize.tsx
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import Stack from '@mui/material/Stack';

export default function RatingSize() {
  return (
    <Stack spacing={2} style={{ padding: 16 }}>
      <Rating
        name="size-large"
        defaultValue={2}
        size="large"
        icon={<StarIcon fontSize="inherit" />}
        emptyIcon={<StarIcon fontSize="inherit" />}
      />
    </Stack>
  );
}