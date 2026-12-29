import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CasinoOutlinedIcon from '@mui/icons-material/CasinoOutlined';
import CloseIcon from '@mui/icons-material/Close';
import RefreshIcon from '@mui/icons-material/Refresh';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';

const wheelColors = ['#1976d2', '#e64a19', '#7b1fa2', '#00897b', '#f9a825', '#3949ab', '#c2185b', '#558b2f'];
const fixedPrizes = ['₱500', '₱500', '₱50', '₱50', '₱50','₱50', '₱50', '₱50', '₱50', '₱50', '₱50', '₱50', '₱50', '₱50', '₱50', '₱20', '₱20', '₱20', '₱20', '₱20','₱20', '₱20', '₱20', '₱20', '₱20'];

const getWheelColor = (item, index, isPrizeMode) => {
  if (isPrizeMode) {
    const amount = Number(item.replace(/[₱,\s]/g, ''));
    if (amount === 50) return '#e53935';
    if (amount === 20) return '#fb8c00';
    if (amount === 500) return '#f9a825';
  }
  return wheelColors[index % wheelColors.length];
};

const shuffleItems = (items) => {
  const shuffledItems = [...items];
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
  }
  return shuffledItems;
};

function useRoulette(initialItems = [], removeWinner = true, onSpinComplete) {
  const [items, setItems] = useState(() => shuffleItems(initialItems));
  const [allItems, setAllItems] = useState(items);
  const [itemInput, setItemInput] = useState('');
  const [itemError, setItemError] = useState('');
  const [winner, setWinner] = useState('');
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const addItem = () => {
    const item = itemInput.trim();
    if (!item || spinning) return;
    if (allItems.some((existingItem) => existingItem.toLowerCase() === item.toLowerCase())) {
      setItemError('That item is already on the wheel.');
      return;
    }

    setItems((currentItems) => [...currentItems, item]);
    setAllItems((currentItems) => [...currentItems, item]);
    setItemInput('');
    setItemError('');
    setWinner('');
  };

  const removeItem = (indexToRemove) => {
    if (spinning) return;
    const itemToRemove = items[indexToRemove];
    setItems((currentItems) => currentItems.filter((_, index) => index !== indexToRemove));
    setAllItems((currentItems) => currentItems.filter((item) => item !== itemToRemove));
    setWinner('');
  };

  const refreshAllItems = () => {
    if (spinning) return;
    setItems(allItems);
    setWinner('');
    setRotation(0);
  };

  const spinWheel = () => {
    if (spinning || items.length === 0) return;

    const winnerIndex = Math.floor(Math.random() * items.length);
    const selectedItem = items[winnerIndex];
    const sliceAngle = 360 / items.length;
    const winnerAngle = (winnerIndex + 0.5) * sliceAngle;
    const targetAngle = (360 - winnerAngle + 360) % 360;
    const currentAngle = ((rotation % 360) + 360) % 360;
    const turnAngle = 5 * 360 + ((targetAngle - currentAngle + 360) % 360);

    setWinner('');
    setSpinning(true);
    setRotation((currentRotation) => currentRotation + turnAngle);
    window.setTimeout(() => {
      setWinner(selectedItem);
      if (removeWinner) {
        setItems((currentItems) => currentItems.filter((_, index) => index !== winnerIndex));
      }
      setSpinning(false);
      if (onSpinComplete) onSpinComplete(selectedItem);
    }, 3500);
  };

  return {
    items,
    allItems,
    itemInput,
    itemError,
    winner,
    spinning,
    rotation,
    setItemInput,
    setItemError,
    addItem,
    removeItem,
    refreshAllItems,
    spinWheel,
  };
}

function BNC() {
  const [mode, setMode] = useState('names');
  const nameRoulette = useRoulette([], true, () => setMode('prizes'));
  const prizeRoulette = useRoulette(fixedPrizes);
  const roulette = mode === 'names' ? nameRoulette : prizeRoulette;
  const isPrizeMode = mode === 'prizes';
  const names = roulette.items;
  const allNames = roulette.allItems;
  const spinning = roulette.spinning;
  const winner = roulette.winner;
  const rotation = roulette.rotation;

  const wheelBackground = names.length
    ? `conic-gradient(${names.map((_, index) => {
      const start = (index / names.length) * 100;
      const end = ((index + 1) / names.length) * 100;
      return `${getWheelColor(names[index], index, isPrizeMode)} ${start}% ${end}%`;
    }).join(', ')})`
    : 'conic-gradient(#e9edf2 0deg 360deg)';

  return (
    <Box sx={{ maxWidth: 1050, mx: 'auto', pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight={800}>
          {isPrizeMode ? 'Prize Roulette' : 'Name Roulette'}
        </Typography>
        <Typography color="text.secondary">
          {isPrizeMode
            ? 'Add prizes to the wheel, then spin to pick what someone wins.'
            : 'Add names to the wheel, then spin to pick a winner.'}
        </Typography>
        <Tabs
          value={mode}
          onChange={(_, nextMode) => {
            if (!nameRoulette.spinning && !prizeRoulette.spinning) setMode(nextMode);
          }}
          sx={{ mt: 1.5, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab
            value="names"
            label="Name Roulette"
            icon={<CasinoOutlinedIcon />}
            iconPosition="start"
            disabled={prizeRoulette.spinning}
          />
          <Tab
            value="prizes"
            label="Prize Roulette"
            icon={<CardGiftcardOutlinedIcon />}
            iconPosition="start"
            disabled={nameRoulette.spinning}
          />
        </Tabs>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(300px, 1fr) minmax(360px, 1fr)' }, gap: 3 }}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" fontWeight={700}>
                {isPrizeMode ? 'Prizes' : 'Participants'}
              </Typography>
              <Button
                size="small"
                startIcon={<RefreshIcon />}
                onClick={roulette.refreshAllItems}
                disabled={isPrizeMode || spinning || allNames.length === names.length}
              >
                Refresh all
              </Button>
            </Box>
            {!isPrizeMode && (
              <Box
                component="form"
                onSubmit={(event) => {
                  event.preventDefault();
                  roulette.addItem();
                }}
                sx={{ display: 'flex', gap: 1, mb: 2 }}
              >
                <TextField
                  fullWidth
                  size="small"
                  label="Enter a name"
                  value={roulette.itemInput}
                  onChange={(event) => {
                    roulette.setItemInput(event.target.value);
                    roulette.setItemError('');
                  }}
                  disabled={spinning}
                  inputProps={{ maxLength: 40 }}
                  error={Boolean(roulette.itemError)}
                  helperText={roulette.itemError}
                />
                <Button
                  type="submit"
                  variant="contained"
                  aria-label="Add name"
                  disabled={!roulette.itemInput.trim() || spinning}
                  sx={{ minWidth: 48 }}
                >
                  <AddIcon />
                </Button>
              </Box>
            )}

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, minHeight: 40 }}>
              {names.map((name, index) => (
                <Chip
                  key={`${name}-${index}`}
                  label={name}
                  onDelete={isPrizeMode ? undefined : () => roulette.removeItem(index)}
                  deleteIcon={isPrizeMode ? undefined : <CloseIcon />}
                  disabled={isPrizeMode ? false : spinning}
                  sx={{
                    color: 'white',
                    bgcolor: getWheelColor(name, index, isPrizeMode),
                    '& .MuiChip-deleteIcon': { color: 'rgba(255,255,255,.8)' },
                    '& .MuiChip-deleteIcon:hover': { color: 'white' },
                  }}
                />
              ))}
              {names.length === 0 && (
                <Typography variant="body2" color="text.secondary">
                  {isPrizeMode
                    ? 'No fixed prizes are configured.'
                    : 'Your participant list is empty. Add names to get started.'}
                </Typography>
              )}
            </Box>
            {names.length > 0 && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                {names.length}{' '}
                {isPrizeMode
                  ? names.length === 1 ? 'prize' : 'prizes'
                  : names.length === 1 ? 'participant' : 'participants'}
                {/* {' · '} */}
                {/* {isPrizeMode ? 'selected prizes are removed after each spin' : 'winners are removed after each spin'} */}
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box sx={{ position: 'relative', width: { xs: 270, sm: 320 }, height: { xs: 270, sm: 320 }, mb: 2 }}>
              <Box
                sx={{
                  position: 'absolute',
                  top: -3,
                  left: '50%',
                  zIndex: 2,
                  transform: 'translateX(-50%)',
                  width: 0,
                  height: 0,
                  borderLeft: '13px solid transparent',
                  borderRight: '13px solid transparent',
                  borderTop: '27px solid #263238',
                  filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.25))',
                }}
              />
              <Box
                aria-label={
                  names.length
                    ? `Roulette wheel with ${names.length} ${isPrizeMode ? 'prizes' : 'names'}`
                    : 'Empty roulette wheel'
                }
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  border: '8px solid white',
                  borderRadius: '50%',
                  background: wheelBackground,
                  boxShadow: '0 4px 18px rgba(20, 35, 50, .2)',
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning ? 'transform 3.4s cubic-bezier(.12,.72,.19,1)' : 'none',
                  overflow: 'hidden',
                }}
              >
                {names.map((name, index) => {
                  const angle = (index + 0.5) * (360 / names.length) - 90;
                  const radians = (angle * Math.PI) / 180;
                  const left = 50 + Math.cos(radians) * 32;
                  const top = 50 + Math.sin(radians) * 32;

                  return (
                    <Typography
                      key={`${name}-${index}`}
                      variant="caption"
                      sx={{
                        position: 'absolute',
                        left: `${left}%`,
                        top: `${top}%`,
                        transform: 'translate(-50%, -50%)',
                        maxWidth: '30%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: names.length > 12 ? 9 : 11,
                        textShadow: '0 1px 3px rgba(0,0,0,.55)',
                      }}
                    >
                      {name}
                    </Typography>
                  );
                })}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 42,
                    height: 42,
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '50%',
                    bgcolor: 'white',
                    boxShadow: '0 2px 8px rgba(0,0,0,.25)',
                  }}
                />
              </Box>
            </Box>

            {winner ? (
              <Typography variant="h6" fontWeight={800} color="success.main" sx={{ mb: 1, textAlign: 'center' }}>
                {isPrizeMode ? 'Prize: ' : 'Winner: '}
                {winner}
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1, minHeight: 24 }}>
                {spinning
                  ? 'The wheel is spinning...'
                  : isPrizeMode ? 'Ready to choose a prize.' : 'Ready when you are.'}
              </Typography>
            )}

            <Button
              fullWidth
              size="large"
              variant="contained"
              startIcon={<CasinoOutlinedIcon />}
              onClick={roulette.spinWheel}
              disabled={spinning || names.length === 0}
              sx={{ maxWidth: 360, height: 48, borderRadius: 2, fontWeight: 700 }}
            >
              {spinning ? 'Spinning...' : 'Spin'}
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default BNC;
