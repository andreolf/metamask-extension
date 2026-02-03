import React, { useCallback, useMemo, useState } from 'react';
import { TransactionMeta } from '@metamask/transaction-controller';
import { useSelector } from 'react-redux';
import { BigNumber } from 'bignumber.js';

import {
  Box,
  Icon,
  IconName,
  IconSize,
  Text,
} from '../../../../../components/component-library';
import { Skeleton } from '../../../../../components/component-library/skeleton';
import {
  ConfirmInfoRow,
  ConfirmInfoRowSize,
} from '../../../../../components/app/confirm/info/row/row';
import { ConfirmInfoAlertRow } from '../../../../../components/app/confirm/info/row/alert-row/alert-row';
import { RowAlertKey } from '../../../../../components/app/confirm/info/row/constants';
import {
  AlignItems,
  BackgroundColor,
  BorderRadius,
  Display,
  FlexDirection,
  IconColor,
  JustifyContent,
  TextColor,
  TextVariant,
} from '../../../../../helpers/constants/design-system';
import { useI18nContext } from '../../../../../hooks/useI18nContext';
import { useFiatFormatter } from '../../../../../hooks/useFiatFormatter';
import { getInternalAccountByAddress } from '../../../../../selectors/accounts';
import { isHardwareAccount } from '../../../../multichain-accounts/account-details/account-type-utils';
import { useConfirmContext } from '../../../context/confirm';
import { useTransactionPayToken } from '../../../hooks/pay/useTransactionPayToken';
import { PayWithModal } from '../../modals/pay-with-modal';
import { TokenIcon } from '../../token-icon';

export { ConfirmInfoRowSize };

export const PayWithRowSkeleton = () => {
  return (
    <Box
      data-testid="pay-with-row-skeleton"
      backgroundColor={BackgroundColor.backgroundDefault}
      borderRadius={BorderRadius.pill}
      display={Display.Flex}
      flexDirection={FlexDirection.Row}
      alignItems={AlignItems.center}
      justifyContent={JustifyContent.center}
      gap={2}
      paddingTop={2}
      paddingBottom={2}
      paddingLeft={2}
      paddingRight={4}
    >
      <Skeleton height="32px" width="32px" style={{ borderRadius: '50%' }} />
      <Skeleton height="18px" width="100px" />
      <Skeleton height="18px" width="100px" />
    </Box>
  );
};

export const PayWithRowEmpty = () => {
  const t = useI18nContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { currentConfirmation } = useConfirmContext<TransactionMeta>();
  const from = currentConfirmation?.txParams?.from;

  const fromAccount = useSelector((state) =>
    getInternalAccountByAddress(state, from ?? ''),
  );

  const canEdit = fromAccount ? !isHardwareAccount(fromAccount) : true;

  const handleClick = useCallback(() => {
    if (!canEdit) {
      return;
    }
    setIsModalOpen(true);
  }, [canEdit]);

  const handleClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      {isModalOpen && (
        <PayWithModal isOpen={isModalOpen} onClose={handleClose} />
      )}
      <Box
        data-testid="pay-with-row-empty"
        onClick={handleClick}
        backgroundColor={BackgroundColor.backgroundAlternative}
        borderRadius={BorderRadius.pill}
        display={Display.Flex}
        flexDirection={FlexDirection.Row}
        alignItems={AlignItems.center}
        justifyContent={JustifyContent.center}
        gap={3}
        paddingTop={2}
        paddingBottom={2}
        paddingLeft={4}
        paddingRight={4}
        style={{
          cursor: canEdit ? 'pointer' : 'default',
        }}
      >
        <Text
          variant={TextVariant.bodyMdMedium}
          color={TextColor.textDefault}
          data-testid="pay-with-empty-label"
        >
          {t('payWith')}
        </Text>
        <Text
          variant={TextVariant.bodyMdMedium}
          color={TextColor.textAlternative}
          data-testid="pay-with-empty-select"
        >
          {t('select')}
        </Text>
        {canEdit && from && (
          <Icon
            name={IconName.ArrowDown}
            size={IconSize.Sm}
            color={IconColor.iconAlternative}
          />
        )}
      </Box>
    </>
  );
};

export const PayWithRow = () => {
  const t = useI18nContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { payToken } = useTransactionPayToken();
  const fiatFormatter = useFiatFormatter();

  const { currentConfirmation } = useConfirmContext<TransactionMeta>();
  const from = currentConfirmation?.txParams?.from;
  const chainId = payToken?.chainId;

  const fromAccount = useSelector((state) =>
    getInternalAccountByAddress(state, from ?? ''),
  );

  const canEdit = fromAccount ? !isHardwareAccount(fromAccount) : true;

  const handleClick = useCallback(() => {
    if (!canEdit) {
      return;
    }
    setIsModalOpen(true);
  }, [canEdit]);

  const handleClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const balanceUsdFormatted = useMemo(
    () => fiatFormatter(new BigNumber(payToken?.balanceUsd ?? '0').toNumber()),
    [fiatFormatter, payToken?.balanceUsd],
  );

  if (!payToken || !chainId) {
    return <PayWithRowEmpty />;
  }

  return (
    <>
      {isModalOpen && (
        <PayWithModal isOpen={isModalOpen} onClose={handleClose} />
      )}
      <Box
        data-testid="pay-with-row"
        onClick={handleClick}
        backgroundColor={BackgroundColor.backgroundAlternative}
        borderRadius={BorderRadius.pill}
        display={Display.Flex}
        flexDirection={FlexDirection.Row}
        alignItems={AlignItems.center}
        justifyContent={JustifyContent.center}
        gap={3}
        paddingTop={2}
        paddingBottom={2}
        paddingLeft={2}
        paddingRight={4}
        style={{
          cursor: canEdit ? 'pointer' : 'default',
        }}
      >
        <TokenIcon chainId={chainId} tokenAddress={payToken.address} />
        <Text
          variant={TextVariant.bodyMdMedium}
          color={TextColor.textDefault}
          data-testid="pay-with-symbol"
        >
          {`${t('payWith')} ${payToken.symbol}`}
        </Text>
        <Text
          variant={TextVariant.bodyMdMedium}
          color={TextColor.textAlternative}
          data-testid="pay-with-balance"
        >
          {balanceUsdFormatted}
        </Text>
        {canEdit && from && (
          <Icon
            name={IconName.ArrowDown}
            size={IconSize.Sm}
            color={IconColor.iconAlternative}
          />
        )}
      </Box>
    </>
  );
};

export type PayWithInfoRowProps = {
  rowVariant?: ConfirmInfoRowSize;
};

export const PayWithInfoRow = ({
  rowVariant = ConfirmInfoRowSize.Default,
}: PayWithInfoRowProps) => {
  const t = useI18nContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { payToken } = useTransactionPayToken();
  const fiatFormatter = useFiatFormatter();

  const { currentConfirmation } = useConfirmContext<TransactionMeta>();
  const from = currentConfirmation?.txParams?.from;
  const chainId = payToken?.chainId;

  const fromAccount = useSelector((state) =>
    getInternalAccountByAddress(state, from ?? ''),
  );

  const canEdit = fromAccount ? !isHardwareAccount(fromAccount) : true;

  const handleClick = useCallback(() => {
    if (!canEdit) {
      return;
    }
    setIsModalOpen(true);
  }, [canEdit]);

  const handleClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const balanceUsdFormatted = useMemo(
    () => fiatFormatter(new BigNumber(payToken?.balanceUsd ?? '0').toNumber()),
    [fiatFormatter, payToken?.balanceUsd],
  );

  const isSmall = rowVariant === ConfirmInfoRowSize.Small;
  const textVariant = isSmall ? TextVariant.bodyMd : TextVariant.bodyMdMedium;

  const hasPayToken = payToken && chainId;

  const pillContent = (
    <Box
      data-testid="pay-with-info-pill"
      onClick={canEdit ? handleClick : undefined}
      backgroundColor={
        canEdit ? BackgroundColor.backgroundMuted : BackgroundColor.transparent
      }
      borderRadius={BorderRadius.pill}
      display={Display.InlineFlex}
      alignItems={AlignItems.center}
      gap={1}
      style={{
        cursor: canEdit ? 'pointer' : 'default',
        padding: canEdit ? '4px 8px' : '0px',
      }}
    >
      {hasPayToken ? (
        <>
          <Box
            display={Display.Flex}
            alignItems={AlignItems.center}
            marginRight={1}
          >
            <TokenIcon
              chainId={chainId}
              tokenAddress={payToken.address}
              size="xs"
            />
          </Box>
          <Text data-testid="pay-with-info-symbol">{payToken.symbol}</Text>
        </>
      ) : (
        <Text
          color={TextColor.textAlternative}
          data-testid="pay-with-info-select"
        >
          {t('select')}
        </Text>
      )}
      {canEdit && from && (
        <Icon
          data-testid="pay-with-info-arrow"
          name={IconName.ArrowDown}
          size={IconSize.Sm}
        />
      )}
    </Box>
  );

  if (isSmall) {
    return (
      <>
        {isModalOpen && (
          <PayWithModal isOpen={isModalOpen} onClose={handleClose} />
        )}
        <ConfirmInfoRow
          data-testid="pay-with-info-row"
          label={t('payWith')}
          rowVariant={rowVariant}
          onClick={canEdit ? handleClick : undefined}
        >
          <Box
            display={Display.Flex}
            flexDirection={FlexDirection.Row}
            alignItems={AlignItems.center}
            gap={2}
            onClick={canEdit ? handleClick : undefined}
            style={{ cursor: canEdit ? 'pointer' : 'default' }}
          >
            {hasPayToken ? (
              <>
                <TokenIcon
                  chainId={chainId}
                  tokenAddress={payToken.address}
                  size="sm"
                />
                <Text
                  variant={textVariant}
                  color={TextColor.textDefault}
                  data-testid="pay-with-info-symbol"
                >
                  {payToken.symbol}
                </Text>
                <Text
                  variant={textVariant}
                  color={TextColor.textAlternative}
                  data-testid="pay-with-info-balance"
                >
                  {balanceUsdFormatted}
                </Text>
              </>
            ) : (
              <Text
                variant={textVariant}
                color={TextColor.textAlternative}
                data-testid="pay-with-info-select"
              >
                {t('select')}
              </Text>
            )}
            {canEdit && from && (
              <Icon
                name={IconName.ArrowDown}
                size={IconSize.Sm}
                color={IconColor.iconAlternative}
              />
            )}
          </Box>
        </ConfirmInfoRow>
      </>
    );
  }

  return (
    <>
      {isModalOpen && (
        <PayWithModal isOpen={isModalOpen} onClose={handleClose} />
      )}
      <ConfirmInfoAlertRow
        alertKey={RowAlertKey.PayWith}
        ownerId={currentConfirmation?.id ?? ''}
        data-testid="pay-with-info-row"
        label={t('payWith')}
        rowVariant={rowVariant}
      >
        {pillContent}
      </ConfirmInfoAlertRow>
    </>
  );
};
