
module yupfun::wrapped_yupfun {
    use std::signer;
    use sui::coin::{Self, Coin};
    use sui::balance;
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};

    struct WrappedYUPFUN has store, copy, drop {
        id: UID,
        supply: u64
    }

    public fun mint(recipient: address, amount: u64, ctx: &mut TxContext): Coin<WrappedYUPFUN> {
        Coin::mint<WrappedYUPFUN>(amount, recipient, ctx)
    }

    public fun burn(coin: Coin<WrappedYUPFUN>) {
        Coin::burn(coin);
    }

    public fun name(): vector<u8> {
        b"YUPFUN Token"
    }

    public fun symbol(): vector<u8> {
        b"YUPFUN"
    }

    public fun decimals(): u8 {
        6
    }
}