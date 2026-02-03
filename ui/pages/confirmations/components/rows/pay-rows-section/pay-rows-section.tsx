import React from 'react';
import { ConfirmInfoSection } from '../../../../../components/app/confirm/info/row/section';
import {
  useIsTransactionPayLoading,
  useTransactionPayRequiredTokens,
} from '../../../hooks/pay/useTransactionPayData';
import { useTransactionPayToken } from '../../../hooks/pay/useTransactionPayToken';
import { PayWithInfoRow } from '../pay-with-row/pay-with-row';
import { BridgeFeeRow } from '../bridge-fee-row/bridge-fee-row';
import { TotalRow } from '../total-row/total-row';
import { RequiredTokensRow } from '../required-tokens-row';

export const PayRowsSection = () => {
  const requiredTokens = useTransactionPayRequiredTokens();
  const isLoading = useIsTransactionPayLoading();
  const { payToken } = useTransactionPayToken();

  const hasRequiredTokens = Boolean(requiredTokens?.length);
  const hasPaymentToken = Boolean(payToken);
  const showPayWithRow = isLoading || hasRequiredTokens;

  if (!showPayWithRow) {
    return null;
  }

  return (
    <ConfirmInfoSection data-testid="pay-rows-section">
      <RequiredTokensRow />
      <PayWithInfoRow />
      {hasPaymentToken && (
        <>
          <BridgeFeeRow />
          <TotalRow />
        </>
      )}
    </ConfirmInfoSection>
  );
};
