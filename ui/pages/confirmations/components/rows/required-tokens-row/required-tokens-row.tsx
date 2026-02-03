import React, { useMemo } from 'react';
import { BigNumber } from 'bignumber.js';
import { Hex } from '@metamask/utils';
import { Box } from '../../../../../components/component-library';
import {
  AlignItems,
  Display,
  FlexDirection,
} from '../../../../../helpers/constants/design-system';
import {
  ConfirmInfoRow,
  ConfirmInfoRowSize,
} from '../../../../../components/app/confirm/info/row/row';
import { TokenStandard } from '../../../../../../shared/constants/transaction';
import { useTransactionPayRequiredTokens } from '../../../hooks/pay/useTransactionPayData';
import { useI18nContext } from '../../../../../hooks/useI18nContext';
import { AmountPill } from '../../simulation-details/amount-pill';
import { AssetPill } from '../../simulation-details/asset-pill';
import type { TokenAssetIdentifier } from '../../simulation-details/types';

export type RequiredTokensRowProps = {
  rowVariant?: ConfirmInfoRowSize;
};

export const RequiredTokensRow = ({
  rowVariant = ConfirmInfoRowSize.Default,
}: RequiredTokensRowProps) => {
  const t = useI18nContext();
  const requiredTokens = useTransactionPayRequiredTokens();

  const visibleTokens = useMemo(
    () => requiredTokens?.filter((token) => !token.skipIfBalance) ?? [],
    [requiredTokens],
  );

  if (!visibleTokens.length) {
    return null;
  }

  return (
    <>
      {visibleTokens.map((token) => {
        const asset: TokenAssetIdentifier = {
          chainId: token.chainId as Hex,
          address: token.address as Hex,
          standard: TokenStandard.ERC20,
        };

        const amount = new BigNumber(token.amountHuman).negated();

        return (
          <ConfirmInfoRow
            key={`${token.chainId}-${token.address}`}
            data-testid="required-tokens-row"
            label={t('requiredToken')}
            rowVariant={rowVariant}
          >
            <Box
              display={Display.Flex}
              flexDirection={FlexDirection.Row}
              alignItems={AlignItems.center}
              gap={1}
            >
              <AmountPill asset={asset} amount={amount} />
              <AssetPill asset={asset} />
            </Box>
          </ConfirmInfoRow>
        );
      })}
    </>
  );
};
