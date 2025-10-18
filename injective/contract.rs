
// SPDX-License-Identifier: MIT
use cosmwasm_std::{Binary, Deps, DepsMut, Env, MessageInfo, Response, StdResult, Uint128};
use cw2::set_contract_version;
use cw20::{Cw20Coin, Cw20ExecuteMsg, Cw20InstantiateMsg, Cw20QueryMsg};

// Version info
const CONTRACT_NAME: &str = "crates.io:wrapped-yupfun";
const CONTRACT_VERSION: &str = "0.1.0";

// Instantiate with standard CW20 config
pub fn instantiate(
    deps: DepsMut,
    _env: Env,
    info: MessageInfo,
    msg: Cw20InstantiateMsg,
) -> StdResult<Response> {
    set_contract_version(deps.storage, CONTRACT_NAME, CONTRACT_VERSION)?;
    cw20_base::contract::instantiate(deps, _env, info, msg)
}

// Delegate execute to CW20 base
pub fn execute(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    msg: Cw20ExecuteMsg,
) -> StdResult<Response> {
    cw20_base::contract::execute(deps, env, info, msg)
}

// Delegate query to CW20 base
pub fn query(deps: Deps, env: Env, msg: Cw20QueryMsg) -> StdResult<Binary> {
    cw20_base::contract::query(deps, env, msg)
}