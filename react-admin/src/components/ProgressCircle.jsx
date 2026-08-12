import React from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/system';
import { tokens } from '../theme';

const ProgressCircle = ({ progress = 0.5, size = 40 }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const radius = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progressValue = progress * 100;

  return (
    <Box
      sx={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={`${size}px`}
        height={`${size}px`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gradient">
            <stop offset="0%" stopColor={colors.primary[400]} />
            <stop offset="100%" stopColor={colors.blueAccent[500]} />
          </linearGradient>
        </defs>
        <circle
          cx={radius}
          cy={radius}
          r={radius - 2} // Adjusted to leave some space for the stroke
          fill="none"
          stroke={colors.greenAccent[500]}
          strokeWidth="4"
        />
        <circle
          cx={radius}
          cy={radius}
          r={radius - 2} // Adjusted to leave some space for the stroke
          fill="none"
          stroke={`url(#gradient)`}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={(circumference * (100 - progressValue)) / 100}
        />
      </svg>
    </Box>
  );
};

export default ProgressCircle;
  